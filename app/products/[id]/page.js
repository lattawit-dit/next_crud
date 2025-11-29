"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Page() {
  const { id } = useParams();
  const { data: session, status } = useSession();
  const router = useRouter();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;

    async function fetchProduct() {
      const res = await fetch(`/api/products/${id}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id, status]);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!confirmed) return;

    const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
    const data = await res.json();

    if (res.ok) {
      setMessage("Product deleted successfully!");
      setTimeout(() => {
        router.push("/products");
      }, 1000);
    } else {
      setMessage(data.message || "Error deleting product.");
    }
  };

  if (status === "loading" || loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto" }}>
      <h1>{product.name}</h1>
      <img src={product.image} height={300} />
      <p>Price: ${product.price}</p>
      <div className="product-buttons">
        <a
          href={`/products/${product.id}/edit`}
          style={{ marginRight: "0.5rem" }}
        >
          <button>Edit Product</button>
        </a>
        <button onClick={handleDelete}>Delete Product</button>
      </div>
      <div className="product-buttons">
        <a href="/products">
          <button>Back to Products</button>
        </a>
      </div>
    </div>
  );
}
