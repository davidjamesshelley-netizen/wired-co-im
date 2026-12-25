import { describe, expect, it } from "vitest";
import { ALLOWED_RECIPIENT, buildResendRecipients, resolveRecipient, validateLeadBody } from "./leadValidation";

describe("resolveRecipient", () => {
  it("accepts only wired@manx.net", () => {
    expect(resolveRecipient("wired@manx.net")).toBe(ALLOWED_RECIPIENT);
    expect(resolveRecipient("WIRED@manx.net")).toBe(ALLOWED_RECIPIENT);
  });

  it("rejects missing, empty, or wrong recipient (no fallback)", () => {
    expect(resolveRecipient(undefined)).toBeNull();
    expect(resolveRecipient("")).toBeNull();
    expect(resolveRecipient("dan@example.com")).toBeNull();
    expect(resolveRecipient("wired@manx.net,dan@example.com")).toBeNull();
  });
});

describe("buildResendRecipients", () => {
  it("returns a single Dan-only recipient", () => {
    expect(buildResendRecipients()).toEqual([ALLOWED_RECIPIENT]);
  });
});

describe("validateLeadBody — homepage quote (unchanged rules)", () => {
  const base = {
    name: "Alex Morgan",
    phone: "07624489966",
    email: "alex@example.com",
    town: "Douglas",
    service: "Sockets",
    details: "Need a new socket fitted.",
    website: "",
  };

  it("accepts a valid quote payload", () => {
    const r = validateLeadBody(base);
    expect(r).toMatchObject({ kind: "quote", name: "Alex Morgan" });
  });

  it("rejects missing phone or email or short details", () => {
    expect(validateLeadBody({ ...base, phone: "" })).toMatchObject({ error: expect.any(String), status: 400 });
    expect(validateLeadBody({ ...base, email: "bad" })).toMatchObject({ status: 400 });
    expect(validateLeadBody({ ...base, details: "hi" })).toMatchObject({ status: 400 });
    expect(validateLeadBody({ ...base, name: "" })).toMatchObject({ status: 400 });
  });
});

describe("validateLeadBody — heated PIV form", () => {
  const base = { formType: "heated-piv", name: "Sam Taylor", town: "IM2 4NN", website: "" };

  it("accepts phone-only with consent", () => {
    const r = validateLeadBody({ ...base, phone: "07624 489966", email: "", consent: true });
    expect(r).toMatchObject({ kind: "heated-piv", consent: true });
  });

  it("accepts email-only with consent", () => {
    const r = validateLeadBody({ ...base, phone: "", email: "sam@example.com", consent: true });
    expect(r).toMatchObject({ kind: "heated-piv", consent: true });
  });

  it("rejects PIV submission without contact consent", () => {
    expect(validateLeadBody({ ...base, phone: "07624489966", consent: false })).toMatchObject({
      status: 400,
      error: "Please agree to be contacted about this enquiry.",
    });
    expect(validateLeadBody({ ...base, phone: "07624489966" })).toMatchObject({ status: 400 });
  });

  it("rejects missing town and missing both contact methods", () => {
    expect(validateLeadBody({ ...base, town: "", phone: "07624489966", consent: true })).toMatchObject({ status: 400 });
    expect(validateLeadBody({ ...base, phone: "", email: "", consent: true })).toMatchObject({ status: 400 });
  });

  it("does not require consent on homepage quote submissions", () => {
    const r = validateLeadBody({
      name: "Alex Morgan",
      phone: "07624489966",
      email: "alex@example.com",
      details: "Need a socket fitted.",
      website: "",
    });
    expect(r).toMatchObject({ kind: "quote" });
  });
});