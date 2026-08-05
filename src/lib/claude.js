/**
 * Browser side only. The API key never leaves the server, so every generation
 * goes through /api/generate instead of hitting api.anthropic.com directly.
 */
export async function callClaude({ system, user, useSearch = false }) {
  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ system, user, useSearch }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status}). Try again in a moment.`);
  }
  if (!data.text) {
    throw new Error("The model came back empty. Try again.");
  }
  return data.text;
}

/** Models sometimes wrap JSON in prose or fences. Strip both, then parse. */
export function parseJSON(raw) {
  let t = String(raw).replace(/```json|```/g, "").trim();
  const s = t.indexOf("{");
  const e = t.lastIndexOf("}");
  if (s !== -1 && e !== -1) t = t.slice(s, e + 1);
  return JSON.parse(t);
}
