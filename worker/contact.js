/**
 * Cloudflare Worker behind the message box: contact.heyranjan.com.
 * It can only email the one verified address set on its EMAIL binding, so it needs no API key.
 */
const ORIGINS = ["https://heyranjan.com", "https://ranjan2829.vercel.app"];
const MAX_BODY = 20_000;
const MAX_MESSAGE = 5000;

const text = (value) => (typeof value === "string" ? value.trim() : "");

/** The first email address someone left in their message, so a reply can reach them. */
const findEmail = (message) => message.match(/[\w.+-]{1,64}@[a-z\d-]{1,63}(?:\.[a-z\d-]{1,63}){1,4}/i)?.[0];

const worker = {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    // Only the site's own pages may post here.
    if (!ORIGINS.includes(origin)) return Response.json({ error: "Not allowed." }, { status: 403 });

    const headers = { "Access-Control-Allow-Origin": origin, Vary: "Origin" };
    const reply = (body, status = 200) => Response.json(body, { status, headers });
    const fail = (error, status) => reply({ error }, status);

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: { ...headers, "Access-Control-Allow-Methods": "POST", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" },
      });
    }
    if (request.method !== "POST") return fail("Not allowed.", 405);

    const { success } = await env.LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unknown" });
    if (!success) return fail("Too many messages from here. Try again in a minute.", 429);

    if (Number(request.headers.get("Content-Length")) > MAX_BODY) return fail("That message is too long.", 413);
    let body;
    try {
      const raw = await request.text();
      if (raw.length > MAX_BODY) return fail("That message is too long.", 413);
      body = JSON.parse(raw);
    } catch {
      return fail("That request could not be read.", 400);
    }

    // Hidden field people never see. Report success so bots learn nothing.
    if (text(body?.website)) return reply({ ok: true });

    const message = text(body?.message);
    if (!message) return fail("Write a message first.", 400);
    if (message.length > MAX_MESSAGE) return fail(`Keep it under ${MAX_MESSAGE} characters.`, 400);

    const replyTo = findEmail(message);
    try {
      await env.EMAIL.send({
        from: { email: "contact@heyranjan.com", name: "heyranjan.com" },
        to: env.TO,
        ...(replyTo && { replyTo }),
        subject: "New message from heyranjan.com",
        // Plain text only, so nothing a visitor types can render as markup.
        text: message,
      });
    } catch (error) {
      console.error("contact: send failed", error?.code ?? error?.name);
      return fail("Your message was not sent.", 502);
    }
    return reply({ ok: true });
  },
};

export default worker;
