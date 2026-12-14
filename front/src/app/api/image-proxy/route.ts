import type { NextRequest } from "next/server";

const BACKEND_URL = (
  process.env.LESAN_API_INTERNAL_URL ??
  process.env.LESAN_API_URL ??
  "http://backend:1410"
).replace(/\/+$/, "");

const allowedExtensions = new Set(["avif", "gif", "jpeg", "jpg", "png", "webp"]);

function errorResponse(message: string, status: number): Response {
  return Response.json({ error: message }, { status });
}

/**
 * Same-origin image proxy for public blog covers. The path is deliberately
 * restricted to files below the backend's uploads directory.
 */
export async function GET(request: NextRequest): Promise<Response> {
  const path = request.nextUrl.searchParams.get("path");
  if (!path) return errorResponse("Missing image path", 400);

  const segments = path.split("/");
  const fileName = segments.at(-1) ?? "";
  const extension = fileName.split(".").at(-1)?.toLowerCase();
  const safeSegment = /^[\p{L}\p{N}._-]+$/u;

  if (
    segments[0] !== "uploads" ||
    segments.length < 2 ||
    segments.some((segment) => !segment || segment === "." || segment === ".." || !safeSegment.test(segment)) ||
    !extension ||
    !allowedExtensions.has(extension)
  ) {
    return errorResponse("Invalid image path", 400);
  }

  const encodedPath = segments.map((segment) => encodeURIComponent(segment)).join("/");

  try {
    const upstream = await fetch(`${BACKEND_URL}/${encodedPath}`, {
      next: { revalidate: 3600 },
    });

    if (!upstream.ok || !upstream.body) {
      return errorResponse("Image not found", 404);
    }

    const contentType = upstream.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().startsWith("image/")) {
      return errorResponse("Unsupported image type", 415);
    }

    const headers = new Headers({
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    });
    const cacheTag = upstream.headers.get("etag");
    if (cacheTag) headers.set("ETag", cacheTag);

    return new Response(upstream.body, { status: 200, headers });
  } catch (error: unknown) {
    console.error("Image proxy request failed", error);
    return errorResponse("Image service unavailable", 502);
  }
}
