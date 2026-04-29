import { NextResponse } from "next/server";
import { searchArcanum } from "@/lib/search";
import type { LanguageCode } from "@/types/arcanum";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const lang = (searchParams.get("lang") ?? "en") as LanguageCode;
  const results = searchArcanum(query, lang);

  return NextResponse.json({
    query,
    count: results.length,
    results
  });
}
