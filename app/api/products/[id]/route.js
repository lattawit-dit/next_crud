// app/api/products/[id]/route.js
import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET(request, { params }) {
  const { id } = params;
  const promisePool = mysqlPool.promise();
  const [rows, field] = await promisePool.query(
    "SELECT * FROM product WHERE id = ?",
    [id]
  );
  if (rows.length == 0) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }
  return NextResponse.json(rows[0]);
}

// PUT route for updating products
export async function PUT(request, { params }) {
  const { id } = params;
  const { name, price, quantity, image, categoryId } = await request.json();

  if (!name || !price || !quantity || !categoryId) {
    return NextResponse.json(
      { message: "Missing required fields" },
      { status: 400 }
    );
  }

  const promisePool = mysqlPool.promise();
  const result = await promisePool.query(
    "UPDATE product SET name = ?, price = ?, quantity = ?, image = ?, categoryId = ? WHERE id = ?",
    [name, price, quantity, image || null, categoryId, id]
  );

  if (result[0].affectedRows === 0) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Product updated" });
}

// DELETE route for deleting products
export async function DELETE(request, { params }) {
  const { id } = params;

  const promisePool = mysqlPool.promise();
  const result = await promisePool.query("DELETE FROM product WHERE id = ?", [
    id,
  ]);

  if (result[0].affectedRows === 0) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Product deleted successfully" });
}
