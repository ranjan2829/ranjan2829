import { NextResponse } from "next/server";
import { validateContact } from "@/lib/contact";
import { site } from "@/lib/site";

const FROM = process.env.CONTACT_FROM ?? "Portfolio <contact@heyranjan.com>";
const TO = process.env.CONTACT_TO ?? site.email;

const MAX_BODY = 20_000;

// Best effort: each server instance keeps its own count, which is enough to stop
// one visitor hammering the form. The honeypot below catches ordinary bots.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (recent.size > 1000) {
    for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const fail = (error: string, status: number, fields?: object) => NextResponse.json({ error, fields }, { status });

export async function POST(request: Request) {
  // Only this site's own pages may post here.
  const origin = request.headers.get("origin");
  if (origin) {
    const host = URL.canParse(origin) ? new URL(origin).host : null;
    if (host !== request.headers.get("host")) return fail("Not allowed.", 403);
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY) return fail("That message is too long.", 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("That request could not be read.", 400);
  }

  // Hidden field people never see. Report success so bots learn nothing.
  if (text(body.website)) return NextResponse.json({ ok: true });

  // Names go into the subject line, so collapse any line breaks.
  const input = { name: text(body.name).replace(/\s+/g, " "), email: text(body.email), message: text(body.message) };
  const fields = validateContact(input);
  if (Object.keys(fields).length > 0) return fail("Check the highlighted fields.", 400, fields);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("contact: RESEND_API_KEY is not set");
    return fail("The form is not available right now.", 503);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail("Too many messages from here. Try again in a few minutes.", 429);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: input.email,
        subject: `Portfolio message from ${input.name}`,
        // Plain text only, so nothing a visitor types can render as markup.
        text: `${input.message}\n\n--\n${input.name}\n${input.email}\nSent from ${site.url}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("contact: Resend returned", response.status);
      return fail("Your message was not sent.", 502);
    }
  } catch (error) {
    console.error("contact: could not reach Resend", error instanceof Error ? error.name : "unknown");
    return fail("Your message was not sent.", 502);
  }

  return NextResponse.json({ ok: true });
}
