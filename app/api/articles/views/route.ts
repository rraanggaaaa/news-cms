import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const getClient = () => createClient(supabaseUrl, supabaseKey);

async function getViewCount(client: ReturnType<typeof getClient>, articleId: string) {
  const { count, error } = await client
    .from("article_views")
    .select("article_id", { count: "exact", head: true })
    .eq("article_id", articleId);

  if (error) {
    throw error;
  }

  return count || 0;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const articleId = searchParams.get("articleId") || "";

    if (!articleId) {
      return NextResponse.json({ error: "Missing articleId" }, { status: 400 });
    }

    const client = getClient();
    const count = await getViewCount(client, articleId);
    return NextResponse.json({ success: true, count });
  } catch (error) {
    return NextResponse.json({ error: "Unable to load visitor count" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const articleId = String(body.articleId || "").trim();
    const visitorId = String(body.visitorId || "").trim();

    if (!articleId || !visitorId) {
      return NextResponse.json({ error: "Missing articleId or visitorId" }, { status: 400 });
    }

    const client = getClient();
    const { error: insertError } = await client.from("article_views").insert({
      article_id: articleId,
      visitor_id: visitorId,
    });

    if (insertError && insertError.code !== "23505") {
      console.error("article_views insert failed", insertError);
      return NextResponse.json({ error: insertError.message }, { status: 500 });
    }

    const count = await getViewCount(client, articleId);
    return NextResponse.json({ success: true, count });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
