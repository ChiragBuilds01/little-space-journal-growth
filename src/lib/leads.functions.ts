import { createServerFn } from "@tanstack/react-start";
import { consultationSchema, journalSchema, OTHER_REASON } from "./leads.schema";

const MIN_FILL_MS = 2500;

export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => consultationSchema.parse(d))
  .handler(async ({ data }) => {
    // Bots that fill instantly get a silent "success" so they don't retry.
    if (Date.now() - data.openedAt < MIN_FILL_MS) return { ok: true as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("consultation_requests").insert({
      full_name: data.fullName,
      country_code: data.countryCode,
      phone_number: data.phone.replace(/[\s\-()]/g, ""),
      email: data.email.toLowerCase(),
      consultation_reason: data.reason,
      additional_message: data.reason === OTHER_REASON && data.message ? data.message : null,
    });
    if (error) {
      console.error("consultation insert failed", error);
      return { ok: false as const, error: "We couldn't save your request. Please try again." };
    }
    return { ok: true as const };
  });

export const submitJournalRequest = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => journalSchema.parse(d))
  .handler(async ({ data }) => {
    if (Date.now() - data.openedAt < MIN_FILL_MS) return { ok: true as const };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("journal_downloads").insert({
      full_name: data.fullName,
      email: data.email.toLowerCase(),
      phone_number: data.phone ? `${data.countryCode} ${data.phone.replace(/[\s\-()]/g, "")}` : null,
      interest_reason: data.interest || null,
      marketing_consent: data.marketingConsent,
    });
    if (error) {
      console.error("journal insert failed", error);
      return { ok: false as const, error: "We couldn't save your details. Please try again." };
    }
    return { ok: true as const };
  });
