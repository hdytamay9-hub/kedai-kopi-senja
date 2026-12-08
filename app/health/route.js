
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

export async function GET() {
  try {
    await sql`SELECT 1`;

    return Response.json({
      status: "ok",
      database: "connected",
      message: "Koneksi database berhasil."
    });
  } catch (error) {
    console.error("Health check gagal:", error);

    return Response.json(
      {
        status: "error",
        database: "disconnected",
        message: "Koneksi database gagal."
      },
      { status: 500 }
    );
  }
}
