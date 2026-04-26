import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET() {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS resultado");
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Error en la conexión a la base de datos" },
      { status: 500 }
    );
  }
}
