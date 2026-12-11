import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 403 });
  }
  return NextResponse.json({ data, count: data?.length ?? 0 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, name, contact, message, property_slug, property_title } = body;

    if (!type || !name || !contact) {
      return NextResponse.json(
        { error: "Campos requeridos: type, name, contact" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("leads")
      .insert({
        type,
        name: String(name).trim(),
        contact: String(contact).trim(),
        message: message ? String(message).trim() : null,
        property_slug: property_slug || null,
        property_title: property_title || null,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Payload JSON inválido" }, { status: 400 });
  }
}
