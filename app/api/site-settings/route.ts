import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

const getClient = () => createClient(supabaseUrl, supabaseKey);

export async function GET() {
  const client = getClient();
  const { data, error } = await client.from("site_settings").select("*").limit(1).maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data || {});
}

export async function POST(request: Request) {
  const body = await request.json();
  const client = getClient();

  const { data, error } = await client.from("site_settings").upsert({
    site_name: body.siteName,
    site_description: body.siteDescription,
    favicon: body.favicon,
    logo: body.logo,
  }).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
