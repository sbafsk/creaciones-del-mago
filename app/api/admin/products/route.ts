import { NextResponse } from "next/server"
import { sql } from "@vercel/postgres"
import { auth } from "@/auth"

// GET all products
export async function GET() {
  try {
    const session = await auth()

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { rows } = await sql`
      SELECT * FROM products
      ORDER BY created_at DESC
    `

    return NextResponse.json(rows)
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}

// POST create new product
export async function POST(request: Request) {
  try {
    const session = await auth()

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const data = await request.json()

    const { rows } = await sql`
      INSERT INTO products (
        id, title, price, currency, rating, category,
        tags, images, short_description, long_description,
        stock_status, is_new, is_popular, is_featured,
        material, color
      ) VALUES (
        ${data.id},
        ${data.title},
        ${data.price},
        ${data.currency || "UYU"},
        ${data.rating || 0},
        ${data.category},
        ${data.tags || []},
        ${data.images || []},
        ${data.shortDescription},
        ${data.longDescription || ""},
        ${data.stockStatus || "in_stock"},
        ${data.isNew || false},
        ${data.isPopular || false},
        ${data.isFeatured || false},
        ${data.material || ""},
        ${data.color || ""}
      )
      RETURNING *
    `

    return NextResponse.json(rows[0], { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
  }
}
