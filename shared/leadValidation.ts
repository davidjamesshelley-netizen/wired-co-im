export const ALLOWED_RECIPIENT = "wired@manx.net" as const;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type LeadBody = {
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
  formType?: unknown;
};

export const str = (v: unknown, max = 2000): string => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function resolveRecipient(configuredToRaw: string | undefined): typeof ALLOWED_RECIPIENT | null {
  const configuredTo = (configuredToRaw || "").trim().toLowerCase();
  if (configuredTo !== ALLOWED_RECIPIENT) return null;
  return ALLOWED_RECIPIENT;
}

export type QuoteValidation = {
  kind: "quote";
  name: string;
  phone: string;
  email: string;
  town: string;
  postcode: string;
  service: string;
  preferredContact: string;
  details: string;
  consent: boolean;
};

export type PivValidation = {
  kind: "heated-piv";
  name: string;
  phone: string;
  email: string;
  town: string;
  details: string;
  consent: boolean;
};

export type ValidationError = { error: string; status: 400 };
export type ValidationResult = QuoteValidation | PivValidation | ValidationError | "spam";

export function validateLeadBody(body: LeadBody): ValidationResult {
  if (str(body.website)) return "spam";

  const formType = str(body.formType, 40);
  const isPiv = formType === "heated-piv";

  const name = str(body.name, 120);
  const phone = str(body.phone, 40);
  const email = str(body.email, 200);
  const town = str(body.town, 120);
  const postcode = str(body.postcode, 20);
  const service = str(body.service, 120) || (isPiv ? "Heated PIV enquiry" : "Electrical");
  const preferredContact = str(body.preferredContact, 20) || "Phone";
  const details = str(body.details, 5000);
  const consent = body.consent === true;

  if (!name) return { error: isPiv ? "Please provide your name." : "Please provide your name.", status: 400 };

  if (isPiv) {
    if (!town) return { error: "Please provide your town or postcode.", status: 400 };
    const phoneOk = phone.replace(/\D/g, "").length >= 6;
    const emailOk = email.length > 0 && EMAIL_RE.test(email);
    if (!phoneOk && !emailOk) {
      return { error: "Please provide a phone number or a valid email address so Dan can reply.", status: 400 };
    }
    if (email.length > 0 && !EMAIL_RE.test(email)) {
      return { error: "Please provide a valid email address, or leave it blank and use your phone number.", status: 400 };
    }
    if (!consent) {
      return { error: "Please agree to be contacted about this enquiry.", status: 400 };
    }
    return { kind: "heated-piv", name, phone, email, town, details, consent };
  }

  const townResolved = town || "Isle of Man";
  if (!phone) return { error: "Please provide a phone number.", status: 400 };
  if (!email || !EMAIL_RE.test(email)) return { error: "Please provide a valid email address.", status: 400 };
  if (details.length < 5) return { error: "Please add a few details about the job.", status: 400 };

  return {
    kind: "quote",
    name,
    phone,
    email,
    town: townResolved,
    postcode,
    service,
    preferredContact,
    details,
    consent,
  };
}

/** Resend payload must deliver only to the allowed recipient (no CC/BCC). */
export function buildResendRecipients(): [typeof ALLOWED_RECIPIENT] {
  return [ALLOWED_RECIPIENT];
}