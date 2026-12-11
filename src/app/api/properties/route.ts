import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const zone = searchParams.get("zone");
  const operation = searchParams.get("operation");

  let query = supabase
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });

  if (category && category !== "all") query = query.eq("category", category);
  if (zone && zone !== "all") query = query.eq("zone", zone);
  if (operation && operation !== "all") query = query.eq("operation", operation);

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ data, count: data?.length ?? 0 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title_es || !body.zone || !body.price_num) {
      return NextResponse.json(
        { error: "Faltan campos obligatorios: title_es, zone, price_num" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("properties")
      .insert(body)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    return NextResponse.json({ data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Payload JSON inválido" }, { status: 400 });
  }
}
