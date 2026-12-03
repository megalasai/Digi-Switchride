import { NextRequest, NextResponse } from "next/server";

function apiOrigin() {
  const raw = process.env.API_PROXY_TARGET?.trim() || process.env.NEXT_PUBLIC_API_URL?.trim() || "";
  if (raw.startsWith("http")) {
    return raw.replace(/\/api\/v1\/?$/, "").replace(/\/$/, "");
  }
  return "http://127.0.0.1:4000";
}

async function proxy(req: NextRequest, path: string[]) {
  const target = `${apiOrigin()}/api/v1/public/${path.join("/")}${req.nextUrl.search}`;
  const headers: Record<string, string> = {
    "content-type": req.headers.get("content-type") || "application/json",
    "x-tenant-slug": req.headers.get("x-tenant-slug") || "helloeveez",
  };
  const init: RequestInit = { method: req.method, headers, redirect: "manual" };
  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = await req.text();
  }
  const res = await fetch(target, init);
  const location = res.headers.get("location");
  if (location && res.status >= 300 && res.status < 400) {
    return NextResponse.redirect(location, res.status);
  }
  const body = await res.arrayBuffer();
  const out = new NextResponse(body, { status: res.status });
  const contentType = res.headers.get("content-type");
  if (contentType) out.headers.set("content-type", contentType);
  return out;
}

async function handle(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  try {
    return await proxy(req, path);
  } catch (err) {
    const message = err instanceof Error ? err.message : "API unavailable";
    return NextResponse.json(
      { message: `Cannot reach the helloeveez API (${message}). Start the API on port 4000.` },
      { status: 502 },
    );
  }
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const PATCH = handle;
export const DELETE = handle;
