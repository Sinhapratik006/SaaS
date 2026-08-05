import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

const ENDPOINT = "https://api.anthropic.com/v1/messages";
const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";
const MAX_TOKENS = Number(process.env.ANTHROPIC_MAX_TOKENS || 2000);

export async function POST(req) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not set on the server. Add it to .env.local and restart." },
      { status: 500 }
    );
  }

  let payload;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Body was not valid JSON." }, { status: 400 });
  }

  const { system, user, useSearch } = payload || {};
  if (!user || typeof user !== "string") {
    return NextResponse.json({ error: "Nothing to generate. The prompt was empty." }, { status: 400 });
  }

  const body = {
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system,
    messages: [{ role: "user", content: user }],
  };

  // Server-side tool: Anthropic runs the search and returns the finished text,
  // so there is no tool loop to run here.
  if (useSearch) {
    body.tools = [{ type: "web_search_20250305", name: "web_search", max_uses: 5 }];
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Anthropic API error", res.status, detail);
      const msg =
        res.status === 429
          ? "Rate limited. Wait a few seconds and try again."
          : res.status === 401
            ? "The API key was rejected. Check ANTHROPIC_API_KEY."
            : `Request failed (${res.status}). Try again in a moment.`;
      return NextResponse.json({ error: msg }, { status: res.status });
    }

    const data = await res.json();
    const text = (data.content || [])
      .filter(b => b.type === "text")
      .map(b => b.text)
      .join("\n")
      .trim();

    return NextResponse.json({ text, usage: data.usage ?? null });
  } catch (err) {
    console.error("Generation failed", err);
    return NextResponse.json({ error: "Could not reach the model. Check your connection." }, { status: 502 });
  }
}
