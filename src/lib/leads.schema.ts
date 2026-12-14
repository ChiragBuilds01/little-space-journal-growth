import { z } from "zod";

export const COUNTRY_CODES = [
  { code: "+91", label: "India (+91)", min: 10, max: 10 },
  { code: "+1", label: "USA / Canada (+1)", min: 10, max: 10 },
  { code: "+44", label: "United Kingdom (+44)", min: 10, max: 10 },
  { code: "+61", label: "Australia (+61)", min: 9, max: 9 },
  { code: "+971", label: "UAE (+971)", min: 8, max: 9 },
  { code: "+65", label: "Singapore (+65)", min: 8, max: 8 },
  { code: "+49", label: "Germany (+49)", min: 10, max: 11 },
  { code: "+33", label: "France (+33)", min: 9, max: 9 },
] as const;

export const CONSULTATION_REASONS = [
  "I'd like help getting started with journaling.",
  "I'd like to build a consistent journaling routine.",
  "I'd like to organize my daily life and improve productivity.",
  "I'd like to explore self-reflection and personal growth.",
  "I'd like recommendations for the right journaling resources.",
  "I'd like to understand how journaling can fit into my everyday routine.",
  "I'd like to discuss something else.",
] as const;
export const OTHER_REASON = "I'd like to discuss something else.";

export const INTEREST_REASONS = [
  "I want to start journaling.",
  "I want to organize my daily routine.",
  "I want to build better habits.",
  "I want to practice self-reflection.",
  "I am interested in personal growth.",
  "I am exploring journaling.",
  "Other.",
] as const;

/** Returns an error message, or null when the number is valid for the country code. */
export function phoneError(countryCode: string, raw: string): string | null {
  const country = COUNTRY_CODES.find((c) => c.code === countryCode);
  if (!country) return "Please choose a valid country code.";
  const digits = raw.replace(/[\s\-()]/g, "");
  if (!/^\d+$/.test(digits)) return "Phone number can only contain digits.";
  if (digits.length < country.min || digits.length > country.max)
    return country.min === country.max
      ? `Please enter a ${country.min}-digit phone number.`
      : `Please enter ${country.min}–${country.max} digits.`;
  if (country.code === "+91" && !/^[6-9]/.test(digits))
    return "Indian mobile numbers start with 6, 7, 8 or 9.";
  return null;
}

const name = z.string().trim().min(2, "Please enter your full name.").max(100, "Name is too long.");
const email = z.string().trim().max(255, "Email is too long.").email("Please enter a valid email address.");
// Spam guards: hidden honeypot must stay empty, and the form must have been open for a moment.
const spam = {
  website: z.string().max(0, "Spam detected."),
  openedAt: z.number(),
};

export const consultationSchema = z
  .object({
    fullName: name,
    countryCode: z.string(),
    phone: z.string().trim(),
    email,
    reason: z.enum(CONSULTATION_REASONS, { message: "Please choose what you'd like to discuss." }),
    message: z.string().trim().max(1000, "Please keep it under 1000 characters.").optional(),
    ...spam,
  })
  .superRefine((v, ctx) => {
    const err = phoneError(v.countryCode, v.phone);
    if (err) ctx.addIssue({ code: "custom", path: ["phone"], message: err });
  });
export type ConsultationInput = z.infer<typeof consultationSchema>;

export const journalSchema = z
  .object({
    fullName: name,
    email,
    countryCode: z.string(),
    phone: z.string().trim(),
    interest: z.union([z.enum(INTEREST_REASONS), z.literal("")]),
    marketingConsent: z.boolean(),
    ...spam,
  })
  .superRefine((v, ctx) => {
    if (v.phone === "") return;
    const err = phoneError(v.countryCode, v.phone);
    if (err) ctx.addIssue({ code: "custom", path: ["phone"], message: err });
  });
export type JournalInput = z.infer<typeof journalSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
