import { describe, expect, it } from "vitest";
import { consultationSchema, journalSchema, phoneError } from "@/lib/leads.schema";

const base = { website: "", openedAt: 0 };

describe("phone validation", () => {
  it("accepts a 10-digit Indian mobile starting 6-9", () => {
    expect(phoneError("+91", "98765 43210")).toBeNull();
  });
  it("rejects Indian numbers with the wrong length or first digit", () => {
    expect(phoneError("+91", "98765")).not.toBeNull();
    expect(phoneError("+91", "1234567890")).not.toBeNull();
  });
});

describe("consultation form", () => {
  const valid = { ...base, fullName: "Asha Rao", countryCode: "+91", phone: "9876543210", email: "asha@example.com", reason: "I'd like help getting started with journaling." };
  it("requires phone, email and a reason", () => {
    expect(consultationSchema.safeParse(valid).success).toBe(true);
    expect(consultationSchema.safeParse({ ...valid, phone: "" }).success).toBe(false);
    expect(consultationSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
    expect(consultationSchema.safeParse({ ...valid, reason: "" }).success).toBe(false);
  });
  it("rejects a filled honeypot", () => {
    expect(consultationSchema.safeParse({ ...valid, website: "spam" }).success).toBe(false);
  });
});

describe("journal form", () => {
  const valid = { ...base, fullName: "Asha Rao", email: "asha@example.com", countryCode: "+91", phone: "", interest: "", marketingConsent: false };
  it("treats phone and interest as optional", () => {
    expect(journalSchema.safeParse(valid).success).toBe(true);
  });
  it("still validates a phone when one is given", () => {
    expect(journalSchema.safeParse({ ...valid, phone: "123" }).success).toBe(false);
  });
});

import { contrast, DEFAULT_PALETTE, rating } from "@/lib/palette";
describe("palette contrast", () => {
  it("rates black on white as AAA (21:1)", () => {
    expect(Math.round(contrast("#000000", "#FFFFFF"))).toBe(21);
    expect(rating(21)).toBe("AAA");
  });
  it("default brand text passes AA on the background", () => {
    expect(contrast(DEFAULT_PALETTE.text, DEFAULT_PALETTE.background)).toBeGreaterThanOrEqual(4.5);
  });
});
