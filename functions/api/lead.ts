/**
 * Cloudflare Pages Function: POST /api/lead
 * Receives quote-form and heated-PIV enquiries and emails them via the Resend API.
 * No npm dependencies: uses the standard Web fetch API.
 */

import {
  ALLOWED_RECIPIENT,
  buildResendRecipients,
  resolveRecipient,
  validateLeadBody,
  type PivValidation,
  type QuoteValidation,
} from "../../shared/leadValidation.ts";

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

const DEFAULT_FROM = "Wired Electrical Services <leads@wired.co.im>";
const DEFAULT_FALLBACK_FROM = "Wired Electrical Services <noreply@manxbespoke.com>";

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

type Row = [string, string];

function buildEmailContent(v: QuoteValidation | PivValidation, reference: string) {
  const isPiv = v.kind === "heated-piv";
  const service = isPiv ? "Heated PIV enquiry" : v.service;
  const town = v.town;
  const postcode = isPiv ? "" : v.postcode;
  const phone = v.phone || "—";
  const email = v.email || "—";
  const preferredContact = isPiv
    ? v.phone && v.email
      ? "Phone or email"
      : v.email
        ? "Email"
        : "Phone"
    : v.preferredContact;
  const details = v.details || (isPiv ? "—" : v.details);

  const isTest = /test/i.test(`${v.name} ${email} ${details}`);
  const subject = oneLine(`${isTest ? "[TEST] " : ""}[Wired.co.im] ${service} enquiry from ${v.name} (${town})`);

  const rows: Row[] = [
    ["Reference", reference],
    ["Name", v.name],
    ["Phone", phone],
    ["Email", email],
    ["Town / area", town],
    ...(isPiv ? [] : ([["Postcode", postcode || "—"]] as Row[])),
    ["Service", service],
    ["Preferred contact", preferredContact],
    ["Consent to contact", v.consent ? "Yes" : "No"],
  ];

  const text = [
    `New enquiry via wired.co.im (${reference})`,
    "",
    ...rows.map(([k, val]) => `${k}: ${val}`),
    "",
    isPiv ? "Description:" : "Job details:",
    details,
    "",
    email !== "—" ? `Reply directly to this email to respond to ${v.name}.` : `Contact ${v.name} using the phone number provided.`,
  ].join("\n");

  const html = `<!doctype html><html><body style="margin:0;background:#F8F7F4;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#0F172A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #E3E0D7">
<tr><td style="background:#0B1117;padding:22px 28px"><div style="color:#F59E0B;font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:700">Wired Electrical Services</div><div style="color:#fff;font-size:20px;font-weight:700;margin-top:6px">${isTest ? "[TEST] " : ""}New enquiry</div><div style="color:#94A3B8;font-size:13px;margin-top:4px">Ref ${esc(reference)}</div></td></tr>
<tr><td style="padding:24px 28px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rows.map(([k, val]) => `<tr><td style="padding:8px 0;width:150px;color:#475569;font-size:13px;vertical-align:top;border-bottom:1px solid #F1EFE9">${esc(k)}</td><td style="padding:8px 0;font-size:15px;font-weight:600;border-bottom:1px solid #F1EFE9">${esc(val)}</td></tr>`).join("\n")}
</table>
<div style="margin-top:22px;color:#475569;font-size:13px">${isPiv ? "Description" : "Job details"}</div>
<div style="margin-top:8px;padding:16px;background:#F8F7F4;border-left:3px solid #F59E0B;border-radius:6px;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(details)}</div>
<p style="margin:22px 0 0;color:#475569;font-size:13px">${email !== "—" ? `Reply to this email to respond directly to ${esc(v.name)}.` : `Use the phone number above to contact ${esc(v.name)}.`}</p></td></tr>
</table></td></tr></table></body></html>`;

  const replyTo = v.email && v.email !== "—" ? v.email : undefined;
  return { subject, text, html, replyTo, isTest };
}

export const onRequestOptions = (): Response => new Response(null, { status: 204, headers: CORS });

export const onRequestPost = async ({ request, env }: Ctx): Promise<Response> => {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }
  if (!body || typeof body !== "object") return json({ ok: false, error: "Invalid request body." }, 400);

  const validated = validateLeadBody(body);
  if (validated === "spam") return json({ ok: true, reference: "WRD-SPAM" });
  if ("error" in validated) return json({ ok: false, error: validated.error }, validated.status);

  if (!env.RESEND_API_KEY) return json({ ok: false, error: "Email delivery is not configured." }, 502);

  // Dan-only delivery: send solely to wired@manx.net. If LEAD_TO_EMAIL is missing or
  // differs, fail closed without contacting the email provider. No fallback recipient.
  if (!resolveRecipient(env.LEAD_TO_EMAIL)) return json({ ok: false, error: "Lead recipient is not configured." }, 502);

  const reference = makeReference();
  const { subject, text, html, replyTo } = buildEmailContent(validated, reference);
  const primaryFrom = env.RESEND_FROM_EMAIL || DEFAULT_FROM;
  const fallbackFrom = env.RESEND_FALLBACK_FROM || DEFAULT_FALLBACK_FROM;
  const to = buildResendRecipients();

  const payload: Record<string, unknown> = { from: primaryFrom, to, subject, html, text };
  if (replyTo) payload.reply_to = replyTo;

  const send = (from: string): Promise<Response> =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, from }),
    });

  try {
    let res = await send(primaryFrom);
    // Sending domain may still be verifying: retry once with the fallback sender (from address only — not recipient).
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

// Re-export for static analysis / tests that import this module.
export { ALLOWED_RECIPIENT, resolveRecipient };