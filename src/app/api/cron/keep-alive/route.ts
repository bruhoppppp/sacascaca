import { NextResponse } from "next/server";

export const maxDuration = 10;

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_VERCEL_URL ??
    process.env.VERCEL_URL ??
    "localhost:3000";
  const protocol = baseUrl.includes("localhost") ? "http" : "https";

  try {
    const res = await fetch(`${protocol}://${baseUrl}/api/health`);
    const data = await res.json();
    return NextResponse.json({
      status: "ok",
      healthCheck: data,
      timestamp: Date.now(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: error instanceof Error ? error.message : "Unknown error",
        timestamp: Date.now(),
      },
      { status: 500 }
    );
  }
}
