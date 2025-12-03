import { NextResponse } from "next/server"
import { sql } from "@vercel/postgres"
import { auth } from "@/auth"

// GET single product
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params

    const { rows } = await sql`
      SELECT * FROM products
      WHERE id = ${id}
    `

    if (rows.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json(rows[0])
  } catch (error) {
    console.error("Error fetching product:", error)
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 })
  }
}

// PUT update product
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const data = await request.json()

    const { rows } = await sql`
      UPDATE products
      SET
        title = ${data.title},
        price = ${data.price},
        currency = ${data.currency || "UYU"},
        rating = ${data.rating || 0},
        category = ${data.category},
        tags = ${data.tags || []},
        images = ${data.images || []},
        short_description = ${data.shortDescription},
        long_description = ${data.longDescription || ""},
        stock_status = ${data.stockStatus || "in_stock"},
        is_new = ${data.isNew || false},
        is_popular = ${data.isPopular || false},
        is_featured = ${data.isFeatured || false},
        material = ${data.material || ""},
        color = ${data.color || ""},
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `

    if (rows.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json(rows[0])
  } catch (error) {
    console.error("Error updating product:", error)
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
  }
}

// DELETE product
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth()

    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params

    const { rows } = await sql`
      DELETE FROM products
      WHERE id = ${id}
      RETURNING id
    `

    if (rows.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, id })
  } catch (error) {
    console.error("Error deleting product:", error)
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 })
  }
}
