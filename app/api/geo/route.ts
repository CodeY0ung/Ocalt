import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() ?? "127.0.0.1";

  return NextResponse.json({
    ip,
    countryCode: "KR",
    detectedAt: new Date().toISOString(),
    source: "mock-ip-geo"
  });
}
