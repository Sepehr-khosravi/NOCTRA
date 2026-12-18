
import { NextRequest, NextResponse } from "next/server";

const API_BASE = "https://api.audius.co/v1";

async function proxy(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await context.params;
    const incoming = new URL(request.url);

    const target = new URL(
      `${API_BASE}/${path.join("/")}`
    );

    target.search = incoming.search;

    const headers = new Headers({
      Accept: "application/json",
    });

    const apiKey = process.env.AUDIUS_API_KEY?.trim();

    if (apiKey) {
      headers.set("x-api-key", apiKey);
    }

    const upstream = await fetch(target, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const body = await upstream.text();

    if (!upstream.ok) {
      console.error("Audius API Error:", {
        status: upstream.status,
        response: body.slice(0, 1000),
        hasApiKey: Boolean(apiKey),
      });
    }

    return new NextResponse(body, {
      status: upstream.status,
      headers: {
        "Content-Type":
          upstream.headers.get("content-type") ??
          "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Audius Proxy Error:", error);

    return NextResponse.json(
      { error: "Audius is temporarily unavailable." },
      { status: 502 }
    );
  }
}

export const GET = proxy;
