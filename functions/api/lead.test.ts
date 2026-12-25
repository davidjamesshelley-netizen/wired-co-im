import { describe, expect, it } from "vitest";
import { onRequestPost } from "./lead";

const pivBase = {
  formType: "heated-piv",
  name: "Sam Taylor",
  town: "Douglas",
  phone: "07624489966",
  email: "",
  website: "",
};

function post(body: Record<string, unknown>) {
  return onRequestPost({
    request: new Request("http://localhost/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
    env: {},
  });
}

describe("functions/api/lead POST — heated PIV consent", () => {
  it("rejects PIV submission without consent (400)", async () => {
    const res = await post({ ...pivBase, consent: false });
    expect(res.status).toBe(400);
    const data = (await res.json()) as { ok?: boolean; error?: string };
    expect(data.ok).toBe(false);
    expect(data.error).toMatch(/agree to be contacted/i);
  });

  it("accepts PIV submission with consent (passes validation before email config)", async () => {
    const res = await post({ ...pivBase, consent: true });
    expect(res.status).not.toBe(400);
    if (res.status === 502) {
      const data = (await res.json()) as { error?: string };
      expect(data.error).not.toMatch(/agree to be contacted/i);
    }
  });
});