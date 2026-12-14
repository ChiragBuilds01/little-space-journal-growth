import { useEffect, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Leaf } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { submitConsultation } from "@/lib/leads.functions";
import { CONSULTATION_REASONS, COUNTRY_CODES, OTHER_REASON, consultationSchema, fieldErrors } from "@/lib/leads.schema";
import { Field, Honeypot, SelectChevron, dialogClass, inputClass } from "./form-bits";
import { ctaClass } from "./Cta";

const empty = { fullName: "", countryCode: "+91", phone: "", email: "", reason: "", message: "" };

export function ConsultationDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const submit = useServerFn(submitConsultation);
  const [v, setV] = useState(empty);
  const [hp, setHp] = useState("");
  const [openedAt, setOpenedAt] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState<typeof empty | null>(null);

  useEffect(() => {
    if (open) {
      setOpenedAt(Date.now());
      if (status === "done") { setStatus("idle"); setV(empty); setSent(null); }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const set = (k: keyof typeof empty) => (e: { target: { value: string } }) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => { const n = { ...p }; delete n[k]; return n; });
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setFormError("");
    const payload = { ...v, message: v.reason === OTHER_REASON ? v.message : "", website: hp, openedAt };
    const parsed = consultationSchema.safeParse(payload);
    if (!parsed.success) { setErrors(fieldErrors(parsed.error)); return; }
    setStatus("sending");
    try {
      const res = await submit({ data: parsed.data });
      if (!res.ok) { setFormError(res.error); setStatus("idle"); return; }
      setSent(v); setStatus("done");
    } catch {
      setFormError("Something went wrong while sending. Your details are still here — please try again.");
      setStatus("idle");
    }
  }

  const err = (k: string) => errors[k];
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `c-${k}-error` : undefined });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={dialogClass}>
        {status === "done" && sent ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-secondary text-primary"><Leaf className="h-7 w-7" /></div>
            <DialogTitle className="font-serif text-3xl sm:text-4xl">Thank you for reaching out!</DialogTitle>
            <DialogDescription className="mt-3 text-base leading-relaxed text-muted-foreground">
              Your consultation request has been received. We're glad you're taking this step towards a more intentional journaling journey.
            </DialogDescription>
            <dl className="mt-6 space-y-2 rounded-2xl bg-secondary/70 p-5 text-left text-sm">
              <div><dt className="inline font-semibold">Name: </dt><dd className="inline">{sent.fullName}</dd></div>
              <div><dt className="inline font-semibold">Email: </dt><dd className="inline break-all">{sent.email}</dd></div>
              <div><dt className="inline font-semibold">Phone: </dt><dd className="inline">{sent.countryCode} {sent.phone}</dd></div>
              <div><dt className="inline font-semibold">Topic: </dt><dd className="inline">{sent.reason}</dd></div>
            </dl>
            <p className="mt-5 font-serif text-xl italic text-primary">Your next step is to wait for our confirmation.</p>
            <button type="button" onClick={() => onOpenChange(false)} className={`${ctaClass("outline")} mt-6`}>Close</button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="relative space-y-5">
            <div className="pr-6">
              <p className="eyebrow mb-3">Free consultation</p>
              <DialogTitle className="font-serif text-3xl leading-tight sm:text-4xl">Let's make a little space for your growth.</DialogTitle>
              <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                We'd love to understand what brings you here. Share a few details and let's start a conversation about your journaling and personal growth goals.
              </DialogDescription>
            </div>
            <Honeypot value={hp} onChange={setHp} />
            <Field id="c-fullName" label="Full Name" required error={err("fullName")}>
              <input id="c-fullName" className={inputClass} placeholder="Enter your full name" autoComplete="name" value={v.fullName} onChange={set("fullName")} {...aria("fullName")} />
            </Field>
            <Field id="c-phone" label="Phone Number" required error={err("phone")}>
              <div className="grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] gap-2">
                <div className="relative">
                  <select aria-label="Country code" className={`${inputClass} appearance-none pr-8`} value={v.countryCode} onChange={set("countryCode")}>
                    {COUNTRY_CODES.map((c) => <option key={c.code} value={c.code}>{c.label}</option>)}
                  </select>
                  <SelectChevron />
                </div>
                <input id="c-phone" type="tel" inputMode="tel" className={inputClass} placeholder="Enter your phone number" autoComplete="tel-national" value={v.phone} onChange={set("phone")} {...aria("phone")} />
              </div>
            </Field>
            <Field id="c-email" label="Email Address" required error={err("email")}>
              <input id="c-email" type="email" inputMode="email" className={inputClass} placeholder="Enter your email address" autoComplete="email" value={v.email} onChange={set("email")} {...aria("email")} />
            </Field>
            <Field id="c-reason" label="What would you like to discuss during your free consultation?" required error={err("reason")}>
              <div className="relative">
                <select id="c-reason" className={`${inputClass} appearance-none pr-10`} value={v.reason} onChange={set("reason")} {...aria("reason")}>
                  <option value="" disabled>Choose one option</option>
                  {CONSULTATION_REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <SelectChevron />
              </div>
            </Field>
            {v.reason === OTHER_REASON && (
              <Field id="c-message" label="Tell us a little more about what you'd like to discuss." error={err("message")}>
                <textarea id="c-message" rows={4} maxLength={1000} className={`${inputClass} resize-y`} placeholder="Share what you'd like us to know..." value={v.message} onChange={set("message")} />
              </Field>
            )}
            {formError && <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{formError}</p>}
            <button type="submit" disabled={status === "sending"} className={`${ctaClass("primary")} w-full disabled:cursor-wait disabled:opacity-70`}>
              {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : "Book my free consultation"}
            </button>
            <p className="text-center text-xs leading-relaxed text-muted-foreground">Your information is private and will only be used to respond to your consultation request.</p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
