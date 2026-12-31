import { z } from "zod";
import { isContact, isName } from "../../../lib/signup";

const schema = z.object({
  name: z.string().trim().refine(isName),
  contact: z.string().trim().refine(isContact),
  website: z.string().optional(), // Hidden trap field: only bots fill it.
});

// Best effort: each server instance counts for itself. A whole hall may share one address.
const LIMIT = 30;
const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, { count: number; until: number }>();

function limited(address: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const seen = hits.get(address);
  if (!seen || seen.until < now) hits.set(address, { count: 1, until: now + WINDOW });
  else seen.count += 1;
  return (hits.get(address)?.count ?? 0) > LIMIT;
}

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request: Request) {
  const address = request.headers.get("x-nf-client-connection-ip") ?? request.headers.get("x-forwarded-for") ?? "unknown";
  if (limited(address)) return reply(429, "Too many tries. Please wait a few minutes.");

  const text = await request.text();
  let body: unknown = null;
  try {
    if (text.length <= 1000) body = JSON.parse(text);
  } catch {
    // Handled by the check below.
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return reply(400, "Check your name and your email or phone number.");

  const { name, contact, website } = parsed.data;
  if (website) return reply(201);

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  const unavailable = () => reply(503, "We could not save your details.");
  if (!url || !key) {
    console.error("signup not saved: Supabase is not configured");
    return unavailable();
  }
  try {
    const saved = await fetch(`${url}/rest/v1/signups`, {
      method: "POST",
      headers: {
        apikey: key,
        // Older service_role keys are tokens and also go here; newer secret keys do not.
        ...(key.startsWith("eyJ") && { authorization: `Bearer ${key}` }),
        "content-type": "application/json",
        prefer: "return=minimal",
      },
      body: JSON.stringify({ name, contact }),
      signal: AbortSignal.timeout(8000),
    });
    if (saved.ok) return reply(201);
    console.error(`signup not saved: database answered ${saved.status}`);
  } catch {
    console.error("signup not saved: database unreachable");
  }
  return unavailable();
}
