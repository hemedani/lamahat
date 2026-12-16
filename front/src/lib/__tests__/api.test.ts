import { afterEach, describe, expect, it, vi } from "vitest";
import { lesanAct } from "../api";

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify({ success: true, body }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

function callOptions(): RequestInit & { next?: { revalidate?: number } } {
  const fetchMock = vi.mocked(fetch);
  const init = fetchMock.mock.calls[0]?.[1];
  if (!init || typeof init !== "object") throw new Error("fetch was not called with init");
  return init as RequestInit & { next?: { revalidate?: number } };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("lesanAct caching", () => {
  it("uses the short ISR window by default", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => jsonResponse([])));

    await lesanAct("blogPost", "gets", { set: {} });

    const init = callOptions();
    expect(init.next).toEqual({ revalidate: 60 });
    expect(init.cache).toBeUndefined();
  });

  it("bypasses the cache when fresh is requested", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => jsonResponse([])));

    await lesanAct("blogPost", "gets", { set: {} }, { fresh: true });

    const init = callOptions();
    expect(init.cache).toBe("no-store");
    expect(init.next?.revalidate).toBe(0);
  });
});
