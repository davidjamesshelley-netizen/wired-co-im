/**
 * Cloudflare Pages Function: POST /api/lead
 * Receives quote-form enquiries and emails them via the Resend API.
 * No npm dependencies: uses the standard Web fetch API.
 */

interface Env {
  RESEND_API_KEY?: string;
  LEAD_TO_EMAIL?: string;
  RESEND_FROM_EMAIL?: string;
  RESEND_FALLBACK_FROM?: string;
}

interface Ctx {
  request: Request;
  env: Env;
}

interface LeadBody {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  town?: unknown;
  postcode?: unknown;
  service?: unknown;
  preferredContact?: unknown;
  details?: unknown;
  website?: unknown;
  consent?: unknown;
}

const ALLOWED_RECIPIENT = "wired@manx.net";
const DEFAULT_FROM = "Wired Electrical Services <leads@wired.co.im>";
const DEFAULT_FALLBACK_FROM = "Wired Electrical Services <noreply@manxbespoke.com>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...CORS },
  });
}

const str = (v: unknown, max = 2000): string => (typeof v === "string" ? v.trim().slice(0, max) : "");

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/** Strip CR/LF so user input can never inject email headers via the subject. */
const oneLine = (s: string): string => s.replace(/[\r\n]+/g, " ").trim();

function makeReference(): string {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let suffix = "";
  for (const b of bytes) suffix += chars[b % chars.length];
  return `WRD-${ymd}-${suffix}`;
}

export const onRequestOptions = (): Response => new Response(null, { status: 204, headers: CORS });

export const onRequestPost = async ({ request, env }: Ctx): Promise<Response> => {
  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }
  if (!body || typeof body !== "object") return json({ ok: false, error: "Invalid request body." }, 400);

  // Honeypot: bots fill this in. Pretend success, send nothing.
  if (str(body.website)) return json({ ok: true, reference: "WRD-SPAM" });

  const name = str(body.name, 120);
  const phone = str(body.phone, 40);
  const email = str(body.email, 200);
  const town = str(body.town, 80) || "Isle of Man";
  const postcode = str(body.postcode, 20);
  const service = str(body.service, 120) || "Electrical";
  const preferredContact = str(body.preferredContact, 20) || "Phone";
  const details = str(body.details, 5000);
  const consent = body.consent === true;

  if (!name) return json({ ok: false, error: "Please provide your name." }, 400);
  if (!phone) return json({ ok: false, error: "Please provide a phone number." }, 400);
  if (!email || !EMAIL_RE.test(email)) return json({ ok: false, error: "Please provide a valid email address." }, 400);
  if (details.length < 5) return json({ ok: false, error: "Please add a few details about the job." }, 400);

  if (!env.RESEND_API_KEY) return json({ ok: false, error: "Email delivery is not configured." }, 502);

  const reference = makeReference();
  const isTest = /test/i.test(`${name} ${email} ${details}`);
  const subject = oneLine(`${isTest ? "[TEST] " : ""}[Wired.co.im] ${service} enquiry from ${name} (${town})`);

  const rows: [string, string][] = [
    ["Reference", reference],
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Town / area", town],
    ["Postcode", postcode || "—"],
    ["Service", service],
    ["Preferred contact", preferredContact],
    ["Consent to contact", consent ? "Yes" : "No"],
  ];

  const text = [
    `New enquiry via wired.co.im (${reference})`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Job details:",
    details,
    "",
    `Reply directly to this email to respond to ${name}.`,
  ].join("\n");

  const html = `<!doctype html><html><body style="margin:0;background:#F8F7F4;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0F172A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #E3E0D7">
<tr><td style="background:#0B1117;padding:22px 28px"><div style="color:#F59E0B;font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:700">Wired Electrical Services</div><div style="color:#fff;font-size:20px;font-weight:700;margin-top:6px">${isTest ? "[TEST] " : ""}New enquiry</div><div style="color:#94A3B8;font-size:13px;margin-top:4px">Ref ${esc(reference)}</div></td></tr>
<tr><td style="padding:24px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rows.map(([k, v]) => `<tr><td style="padding:8px 0;width:150px;color:#475569;font-size:13px;vertical-align:top;border-bottom:1px solid #F1EFE9">${esc(k)}</td><td style="padding:8px 0;font-size:15px;font-weight:600;border-bottom:1px solid #F1EFE9">${esc(v)}</td></tr>`).join("\n")}
</table>
<div style="margin-top:22px;color:#475569;font-size:13px">Job details</div>
<div style="margin-top:8px;padding:16px;background:#F8F7F4;border-left:3px solid #F59E0B;border-radius:6px;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(details)}</div>
<p style="margin:22px 0 0;color:#475569;font-size:13px">Reply to this email to respond directly to ${esc(name)}.</p></td></tr>
</table></td></tr></table></body></html>`;

  // Dan-only delivery: send solely to wired@manx.net. If LEAD_TO_EMAIL is missing or
  // differs, fail closed without contacting the email provider. No fallback recipient.
  const configuredTo = (env.LEAD_TO_EMAIL || "").trim().toLowerCase();
  if (configuredTo !== ALLOWED_RECIPIENT) return json({ ok: false, error: "Lead recipient is not configured." }, 502);
  const primaryFrom = env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const fallbackFrom = env.RESEND_FALLBACK_FROM || DEFAULT_FALLBACK_FROM;

  const send = (from: string): Promise<Response> =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [ALLOWED_RECIPIENT], reply_to: email, subject, html, text }),
    });

  try {
    let res = await send(primaryFrom);
    // Sending domain may still be verifying: retry once with the fallback sender.
    if ((res.status === 403 || res.status === 422) && fallbackFrom && fallbackFrom !== primaryFrom) {
      res = await send(fallbackFrom);
    }
    if (!res.ok) {
      const detail = (await res.text().catch(() => "")).slice(0, 300);
      return json({ ok: false, error: `Email provider rejected the request (${res.status}).`, detail }, 502);
    }
    return json({ ok: true, reference, delivered: true });
  } catch (err) {
    return json({ ok: false, error: "Could not reach the email provider.", detail: err instanceof Error ? err.message : String(err) }, 502);
  }
};
