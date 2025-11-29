import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET(request) {
  const promisePool = mysqlPool.promise();
  const [rows, field] = await promisePool.query("SELECT * FROM product");
  return NextResponse.json(rows);
}
export async function POST(request) {
  try {
    const { name, price, quantity, image, categoryId } = await request.json();

    if (!name || !price || !quantity || !categoryId) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const promisePool = mysqlPool.promise();
    const result = await promisePool.query(
      "INSERT INTO product (name, price, quantity, image, categoryId) VALUES (?, ?, ?, ?, ?)",
      [name, price, quantity, image || null, categoryId]
    );

    return NextResponse.json(
      { message: "Product created", id: result[0].insertId },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Error creating product", error: error.message },
      { status: 500 }
    );
  }
}
