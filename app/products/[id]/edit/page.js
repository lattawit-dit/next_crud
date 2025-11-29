"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function EditProduct() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, status } = useSession();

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
      } else {
        setMessage("Product not found");
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id, status]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("Product updated successfully!");
      setTimeout(() => router.push(`/products/${id}`), 1000);
    } else {
      setMessage(data.message || "Error updating product.");
    }
  };

  if (status === "loading" || loading) return <div>Loading...</div>;
  if (!product) return <div>{message}</div>;

  return (
    <div style={{ maxWidth: 800, margin: "2rem auto" }}>
      <h1>Edit Product</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label>Name</label>
          <input
            type="text"
            value={product.name}
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
            required
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>Price</label>
          <input
            type="number"
            value={product.price}
            onChange={(e) => setProduct({ ...product, price: e.target.value })}
            required
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>Quantity</label>
          <input
            type="number"
            value={product.quantity}
            onChange={(e) =>
              setProduct({ ...product, quantity: e.target.value })
            }
            required
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>Image URL</label>
          <input
            type="text"
            value={product.image || ""}
            onChange={(e) => setProduct({ ...product, image: e.target.value })}
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <label>Category ID</label>
          <input
            type="number"
            value={product.categoryId}
            onChange={(e) =>
              setProduct({ ...product, categoryId: e.target.value })
            }
            required
          />
        </div>
        <button type="submit">Update Product</button>
      </form>
      {message && <p>{message}</p>}
      <a
        href={`/products/${id}`}
        style={{ display: "inline-block", marginTop: "1rem" }}
      >
        Back to Product Details
      </a>
    </div>
  );
}
