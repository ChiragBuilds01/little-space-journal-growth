import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Download, Loader2, BookOpen } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { submitJournalRequest } from "@/lib/leads.functions";
import { COUNTRY_CODES, INTEREST_REASONS, fieldErrors, journalSchema } from "@/lib/leads.schema";
import { JOURNAL_PDF_URL } from "@/lib/site-config";
import { Field, Honeypot, SelectChevron, dialogClass, inputClass } from "./form-bits";
import { ctaClass } from "./Cta";

const empty = { fullName: "", email: "", countryCode: "+91", phone: "", interest: "" };

export function JournalDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const submit = useServerFn(submitJournalRequest);
  const [v, setV] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState("");
  const [openedAt, setOpenedAt] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [formError, setFormError] = useState("");

  useEffect(() => { if (open) setOpenedAt(Date.now()); }, [open]);

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => { const n = { ...p }; delete n[k]; return n; });
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setFormError("");
    const parsed = journalSchema.safeParse({ ...v, marketingConsent: consent, website: hp, openedAt });
    if (!parsed.success) { setErrors(fieldErrors(parsed.error)); return; }
    setStatus("sending");
    try {
      const res = await submit({ data: parsed.data });
      if (!res.ok) { setFormError(res.error); setStatus("idle"); return; }
      setStatus("done");
    } catch {
      setFormError("Something went wrong while sending. Your details are still here — please try again.");
      setStatus("idle");
    }
  }

  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `j-${k}-error` : undefined });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={dialogClass}>
        {status === "done" ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-secondary text-primary"><BookOpen className="h-7 w-7" /></div>
            <DialogTitle className="font-serif text-3xl sm:text-4xl">Your little space is ready!</DialogTitle>
            <DialogDescription className="mt-3 text-base leading-relaxed text-muted-foreground">
              Thank you for joining us. Your free Daily Digital Journal is ready.
            </DialogDescription>
            {JOURNAL_PDF_URL ? (
              <a href={JOURNAL_PDF_URL} download className={`${ctaClass("primary")} mt-7`}><Download className="h-4 w-4" /> Download my journal</a>
            ) : (
              <div className="mt-7 space-y-3">
                <button type="button" disabled aria-describedby="pdf-note" className={`${ctaClass("primary")} cursor-not-allowed opacity-60`}><Download className="h-4 w-4" /> Download my journal</button>
                <p id="pdf-note" className="mx-auto max-w-sm rounded-xl bg-secondary px-4 py-3 text-sm text-muted-foreground">
                  The journal download hasn't been set up yet — the PDF still needs to be uploaded. Your details are saved, and we'll make sure it reaches you.
                </p>
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="relative space-y-5">
            <div className="pr-6">
              <p className="eyebrow mb-3">Free Daily Digital Journal</p>
              <DialogTitle className="font-serif text-3xl leading-tight sm:text-4xl">Your little space starts here.</DialogTitle>
              <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Get your free Daily Digital Journal and make a little time for yourself every day.
              </DialogDescription>
            </div>
            <Honeypot value={hp} onChange={setHp} />
            <Field id="j-fullName" label="Full Name" required error={errors["fullName"]}>
              <input id="j-fullName" className={inputClass} placeholder="Enter your full name" autoComplete="name" value={v.fullName} onChange={set("fullName")} {...aria("fullName")} />
            </Field>
            <Field id="j-email" label="Email Address" required error={errors["email"]}>
              <input id="j-email" type="email" inputMode="email" className={inputClass} placeholder="Enter your email address" autoComplete="email" value={v.email} onChange={set("email")} {...aria("email")} />
            </Field>
            <Field id="j-phone" label="Phone Number" error={errors["phone"]}>
              <div className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-2">
                <div className="relative">
                  <select aria-label="Country code" className={`${inputClass} appearance-none pr-8`} value={v.countryCode} onChange={set("countryCode")}>
                    {COUNTRY_CODES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
                  </select>
                  <SelectChevron />
                </div>
                <input id="j-phone" type="tel" inputMode="tel" className={inputClass} placeholder="Enter your phone number" autoComplete="tel-national" value={v.phone} onChange={set("phone")} {...aria("phone")} />
              </div>
            </Field>
            <Field id="j-interest" label="What brings you here?">
              <div className="relative">
                <select id="j-interest" className={`${inputClass} appearance-none pr-10`} value={v.interest} onChange={set("interest")}>
                  <option value="">Choose one (optional)</option>
                  {INTEREST_REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <SelectChevron />
              </div>
            </Field>
            <div className="flex items-start gap-3">
              <Checkbox id="j-consent" checked={consent} onCheckedChange={(c) => setConsent(c === true)} className="mt-0.5 h-5 w-5 shrink-0" />
              <label htmlFor="j-consent" className="text-sm leading-relaxed text-muted-foreground">
                Yes, I'd like to receive occasional journaling tips, prompts and updates by email. (Optional — unsubscribe anytime.)
              </label>
            </div>
            {formError && <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{formError}</p>}
            <button type="submit" disabled={status === "sending"} className={`${ctaClass("primary")} w-full disabled:cursor-wait disabled:opacity-70`}>
              {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Preparing…</> : "Get my free journal"}
            </button>
            <p className="text-center text-xs text-muted-foreground">Your information is safe with us. We respect your privacy.</p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
