"use client";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect to /products if user is logged in
  useEffect(() => {
    if (status === "authenticated") {
      router.push("/products");
    }
  }, [status, router]);

  if (status === "loading") {
    return <div style={{ maxWidth: 400, margin: "2rem auto" }}>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", textAlign: "center" }}>
      <h1>Welcome</h1>
      <p>Please login or register to continue</p>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          marginTop: "2rem",
        }}
      >
        <a href="/login">
          <button style={{ width: "100%" }}>Login</button>
        </a>
        <a href="/register">
          <button style={{ width: "100%" }}>Register</button>
        </a>
      </div>
    </div>
  );
}
