
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

// Mengambil seluruh data produk
export async function GET() {
  try {
    const products = await sql`
      SELECT id, name, price, description, created_at
      FROM products
      ORDER BY id ASC
    `;

    return Response.json(products);
  } catch (error) {
    console.error("Gagal mengambil produk:", error);

    return Response.json(
      { message: "Gagal mengambil data produk." },
      { status: 500 }
    );
  }
}

// Menambahkan produk baru
export async function POST(request) {
  try {
    const body = await request.json();

    const name = body.name?.trim();
    const price = Number(body.price);
    const description = body.description?.trim() || "";

    if (!name || !Number.isInteger(price) || price <= 0) {
      return Response.json(
        { message: "Nama dan harga produk tidak valid." },
        { status: 400 }
      );
    }

    const [product] = await sql`
      INSERT INTO products (name, price, description)
      VALUES (${name}, ${price}, ${description})
      RETURNING id, name, price, description, created_at
    `;

    return Response.json(product, { status: 201 });
  } catch (error) {
    console.error("Gagal menyimpan produk:", error);

    return Response.json(
      { message: "Gagal menyimpan produk." },
      { status: 500 }
    );
  }
}
