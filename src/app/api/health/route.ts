import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { count, error } = await supabase
    .from("properties")
    .select("*", { count: "exact", head: true });

  if (error) {
    return NextResponse.json(
      { ok: false, database: "error", message: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    service: "Salas Real Estate & Design API",
    database: "connected",
    propertiesCount: count ?? 0,
    timestamp: new Date().toISOString(),
  });
}
