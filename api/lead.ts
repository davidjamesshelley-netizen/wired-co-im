const EMAIL_RE = /^[^s@]+@[^s@]+.[^s@]+$/;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function makeReference(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `WRD-${y}${m}${d}-${suffix}`;
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const website = String(body.website ?? "").trim();
  if (website.length > 0) {
    return Response.json({ ok: true, reference: "WRD-SPAM" }, { status: 200 });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  const town = String(body.town ?? "Isle of Man").trim() || "Isle of Man";
  const postcode = String(body.postcode ?? "").trim();
  const service = String(body.service ?? "General Electrical Enquiry").trim() || "General Electrical Enquiry";
  const preferredContact = String(body.preferredContact ?? "Phone").trim() || "Phone";
  const details = String(body.details ?? "").trim();

  if (name.length < 2) {
    return Response.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (phone.length < 6) {
    return Response.json({ ok: false, error: "Please enter a valid phone number." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (details.length < 5) {
    return Response.json({ ok: false, error: "Please tell us a little about the electrical work you need." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ ok: false, error: "Email delivery is not configured yet. Please call 07624 489966." }, { status: 502 });
  }

  // Dan-only delivery: send solely to wired@manx.net. If LEAD_TO_EMAIL is missing or
  // differs, fail closed without contacting the email provider. No fallback recipient.
  const ALLOWED_RECIPIENT = "wired@manx.net";
  const configuredTo = (process.env.LEAD_TO_EMAIL || "").trim().toLowerCase();
  if (configuredTo !== ALLOWED_RECIPIENT) {
    return Response.json({ ok: false, error: "Lead recipient is not configured." }, { status: 502 });
  }
  const primaryFrom = process.env.RESEND_FROM_EMAIL || "Wired Electrical Services <noreply@manxbespoke.com>";
  const fallbackFrom = process.env.RESEND_FALLBACK_FROM || "Wired Electrical Services <noreply@manxbespoke.com>";
  const reference = makeReference();

  const isTest = /test/i.test(`${name} ${email} ${details}`);
  const subject = `${isTest ? "[TEST] " : ""}[Wired.co.im] ${service} enquiry from ${name} (${town})`;

  const text = [
    `New quote enquiry from wired.co.im`,
    `Reference: ${reference}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Town / Area: ${town}${postcode ? ` (${postcode})` : ""}`,
    `Service: ${service}`,
    `Preferred Contact: ${preferredContact}`,
    ``,
    `Job Details:`,
    details,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
      <div style="background: #0b1117; color: #f8fafc; padding: 20px 24px; border-radius: 10px 10px 0 0; border-bottom: 3px solid #f59e0b;">
        <h1 style="margin: 0; font-size: 18px; letter-spacing: 0.04em;">WIRED ELECTRICAL SERVICES — NEW LEAD</h1>
        <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">Reference: <strong>${escapeHtml(reference)}</strong></p>
      </div>
      <div style="padding: 24px; background: #ffffff; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 10px 10px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 150px;">Name</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Phone</td><td style="padding: 6px 0;"><a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Location</td><td style="padding: 6px 0;">${escapeHtml(town)}${postcode ? ` (${escapeHtml(postcode)})` : ""}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Service</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(service)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;">Preferred Contact</td><td style="padding: 6px 0;">${escapeHtml(preferredContact)}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 14px 16px; background: #f8fafc; border-left: 3px solid #f59e0b; border-radius: 4px;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; margin-bottom: 6px;">Job Details</div>
          <div style="white-space: pre-wrap; font-size: 14px; line-height: 1.55;">${escapeHtml(details)}</div>
        </div>
      </div>
    </div>
  `;

  async function sendViaResend(from: string) {
    return fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [ALLOWED_RECIPIENT],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });
  }

  let res = await sendViaResend(primaryFrom);
  if (!res.ok && (res.status === 403 || res.status === 422) && fallbackFrom !== primaryFrom) {
    res = await sendViaResend(fallbackFrom);
  }

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    return Response.json(
      { ok: false, error: "Could not deliver your enquiry right now. Please call 07624 489966.", detail: errText.slice(0, 200) },
      { status: 502 }
    );
  }

  return Response.json({ ok: true, reference, delivered: true }, { status: 200 });
}
