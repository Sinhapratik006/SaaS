/**
 * Everything in this file runs locally on the text. No model call, no invented
 * numbers. Each score can be traced back to a measurable property of the string.
 */

export const TELLS = [
  "delve", "dive into", "game changer", "game-changer", "fast-paced", "leverage",
  "unlock", "seamless", "robust", "furthermore", "moreover", "it's worth noting",
  "in the world of", "landscape", "testament", "navigating the", "tapestry",
  "elevate", "supercharge", "in conclusion", "that said", "at the end of the day",
  "revolutionize", "cutting-edge", "harness", "embark", "myriad", "plethora",
  "i hope this finds you well", "reach out", "circle back", "synergy", "utilize",
];

export function diagnose(text = "") {
  const clean = text.trim();
  if (!clean) return null;

  const sentences = clean.split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(Boolean);
  const words = clean.split(/\s+/).filter(Boolean);
  const lens = sentences.map(s => s.split(/\s+/).filter(Boolean).length);
  const avg = lens.reduce((a, b) => a + b, 0) / Math.max(lens.length, 1);
  const variance = lens.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / Math.max(lens.length, 1);
  const burstiness = Math.sqrt(variance) / Math.max(avg, 1); // higher = more human rhythm

  const lower = clean.toLowerCase();
  const hits = TELLS.filter(p => lower.includes(p));
  const emdash = (clean.match(/—/g) || []).length;
  const contractions = (lower.match(/\b\w+'(s|t|re|ve|ll|d|m)\b/g) || []).length;
  const adverbs = (lower.match(/\b\w+ly\b/g) || []).length;
  const firstPerson = /\b(i|my|me|we)\b/.test(lower);
  const listy = (clean.match(/^\s*[-*•]\s/gm) || []).length;

  let score = 62;
  score += Math.min(burstiness * 42, 20);            // varied rhythm reads human
  score -= hits.length * 6;                          // stock LLM phrasing
  score -= emdash * 4;                               // em-dash pile-up is a tell
  score += Math.min((contractions / Math.max(words.length, 1)) * 260, 12);
  score -= Math.max(0, (adverbs / Math.max(words.length, 1)) * 200 - 4);
  score += firstPerson ? 6 : -8;
  score -= listy > 3 ? 6 : 0;
  score -= avg > 26 ? 8 : 0;
  score = Math.max(4, Math.min(97, Math.round(score)));

  const notes = [];
  if (hits.length) notes.push(`Stock phrasing: ${hits.slice(0, 4).join(", ")}`);
  if (emdash) notes.push(`${emdash} em-dash${emdash > 1 ? "es" : ""}. Swap for commas or a full stop.`);
  if (burstiness < 0.35) notes.push("Sentence lengths are too even. Break one up, run one long.");
  if (!firstPerson) notes.push("No first-person voice. Reddit reads that as marketing copy.");
  if (avg > 26) notes.push("Sentences average over 26 words. Trim.");
  if (!notes.length) notes.push("Rhythm and vocabulary read like a person wrote it.");

  return {
    score,
    notes,
    stats: {
      words: words.length,
      sentences: sentences.length,
      avg: Math.round(avg),
      burstiness: burstiness.toFixed(2),
      tells: hits.length,
    },
  };
}

export const SPAM_FLAGS = [
  { re: /\b(guarantee|guaranteed|risk[- ]free|100%|act now|limited time)\b/i, w: 18, msg: "Hard-sell language" },
  { re: /\b(i hope this (message|email) finds you well|hope you're doing well)\b/i, w: 12, msg: "Template opener" },
  { re: /https?:\/\//i, w: 14, msg: "Link in a first message" },
  { re: /!{2,}/, w: 10, msg: "Multiple exclamation marks" },
  { re: /\b[A-Z]{5,}\b/, w: 8, msg: "Shouty caps" },
  { re: /\b(quick question|just following up|touch base|pick your brain)\b/i, w: 9, msg: "Worn-out filler" },
  { re: /\b(calendly|book a (call|demo)|15[- ]min)\b/i, w: 11, msg: "Asks for time in message one" },
];

export function dmCheck(text = "", recipient = {}) {
  const flags = SPAM_FLAGS.filter(f => f.re.test(text));
  const risk = Math.min(96, flags.reduce((a, f) => a + f.w, 0) + (text.length > 900 ? 12 : 0));
  const lower = text.toLowerCase();

  let personal = 0;
  if (recipient.name && lower.includes(String(recipient.name).split(" ")[0].toLowerCase())) personal += 30;
  if (recipient.company && lower.includes(String(recipient.company).toLowerCase())) personal += 25;
  if (recipient.role && lower.includes(String(recipient.role).toLowerCase().split(" ")[0])) personal += 15;
  if (recipient.detail && recipient.detail.length > 8) {
    const key = recipient.detail.toLowerCase().split(/\s+/).filter(w => w.length > 4).slice(0, 3);
    if (key.some(k => lower.includes(k))) personal += 30;
  }

  return { risk, personal: Math.min(100, personal), flags: flags.map(f => f.msg) };
}
