import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const getClient = () => createClient(supabaseUrl, supabaseKey);

export async function GET() {
  const client = getClient();
  const { data, error } = await client.from("themes").select("*").limit(1).maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    data || {
      primary_color: "#020617",
      secondary_color: "#0891b2",
      navbar_color: "#ffffff",
      footer_color: "#f8fafc",
      font_family: "Inter",
      logo_url: "",
    },
  );
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const client = getClient();

    const payload = {
      primary_color: body.primaryColor || "#020617",
      secondary_color: body.secondaryColor || "#0891b2",
      navbar_color: body.navbarColor || "#ffffff",
      footer_color: body.footerColor || "#f8fafc",
      font_family: body.fontFamily || "Inter",
      logo_url: body.logoUrl || null,
    };

    const { data: existing, error: fetchError } = await client.from("themes").select("*").limit(1).maybeSingle();

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    const { data, error } = existing
      ? await client.from("themes").update(payload).eq("id", existing.id).select().single()
      : await client.from("themes").insert(payload).select().single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
