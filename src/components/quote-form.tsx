import { useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { projectTypes, quoteSchema, type QuoteFormValues } from "@/lib/quote-schema";
import { submitQuoteRequest } from "@/lib/quote.functions";
import { business } from "@/lib/site-data";

const initialValues: QuoteFormValues = {
  fullName: "",
  phone: "",
  email: "",
  projectType: "Driveway",
  projectLocation: "",
  projectDetails: "",
  preferredContact: "Phone",
  website: "",
};

type FieldErrors = Partial<Record<keyof QuoteFormValues, string>>;

export function QuoteForm() {
  const [values, setValues] = useState<QuoteFormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const submit = useServerFn(submitQuoteRequest);

  const update = <K extends keyof QuoteFormValues>(key: K, value: QuoteFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    if (status === "error") setStatus("idle");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof QuoteFormValues | undefined;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    setStatus("submitting");
    try {
      await submit({ data: parsed.data });
      setValues(initialValues);
      setErrors({});
      setStatus("success");
      requestAnimationFrame(() => {
        document.getElementById("quote-request-status")?.scrollIntoView({ block: "center" });
      });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div id="quote-request-status" className="flex min-h-[480px] scroll-mt-28 flex-col items-start justify-center border-t-4 border-orange bg-card p-7 sm:p-10" role="status">
        <CheckCircle2 className="size-12 text-orange" aria-hidden="true" />
        <h2 className="mt-7 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Your request has been received.</h2>
        <p className="mt-4 max-w-md leading-7 text-concrete-dark">
          Thank you for contacting Rymor Concrete. Your project details are saved, and the team can follow up using your preferred contact method.
        </p>
        <button type="button" className="button-dark mt-8" onClick={() => setStatus("idle")}>
          Send another request <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border-t-4 border-orange bg-card p-6 sm:p-8 lg:p-10" aria-label="Request a concrete quote">
      <div className="mb-8">
        <p className="eyebrow text-orange">Project enquiry</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">Tell us about your project.</h2>
        <p className="mt-3 text-sm leading-6 text-concrete-dark">Fields marked with <span className="text-orange">*</span> are required.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full Name" error={errors.fullName} required>
          <input className="form-field" autoComplete="name" value={values.fullName} onChange={(event) => update("fullName", event.target.value)} aria-invalid={Boolean(errors.fullName)} required />
        </FormField>
        <FormField label="Phone Number" error={errors.phone} required>
          <input className="form-field" type="tel" autoComplete="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} aria-invalid={Boolean(errors.phone)} required />
        </FormField>
        <FormField label="Email Address" error={errors.email} required>
          <input className="form-field" type="email" autoComplete="email" value={values.email} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(errors.email)} required />
        </FormField>
        <FormField label="Project Type" error={errors.projectType} required>
          <select className="form-field" value={values.projectType} onChange={(event) => update("projectType", event.target.value as QuoteFormValues["projectType"])} required>
            {projectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </FormField>
        <div className="sm:col-span-2">
          <FormField label="Project Location" error={errors.projectLocation} required>
            <input className="form-field" autoComplete="address-level2" placeholder="Community or city" value={values.projectLocation} onChange={(event) => update("projectLocation", event.target.value)} aria-invalid={Boolean(errors.projectLocation)} required />
          </FormField>
        </div>
        <div className="sm:col-span-2">
          <FormField label="Project Details" error={errors.projectDetails} required>
            <textarea className="form-field min-h-36 resize-y" placeholder="Tell us what you’re planning and any details that would help us understand the work." value={values.projectDetails} onChange={(event) => update("projectDetails", event.target.value)} aria-invalid={Boolean(errors.projectDetails)} required />
          </FormField>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-ink">Preferred Contact Method <span className="text-orange">*</span></legend>
        <div className="mt-3 flex gap-3">
          {(["Phone", "Email"] as const).map((method) => (
            <label key={method} className="flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 border border-ink/15 px-4 text-sm font-medium text-ink has-checked:border-orange has-checked:bg-orange/10">
              <input type="radio" name="preferredContact" value={method} checked={values.preferredContact === method} onChange={() => update("preferredContact", method)} className="accent-orange" />
              {method}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => update("website", event.target.value)} />
      </div>

      {status === "error" ? (
        <div className="mt-6 border-l-2 border-destructive bg-destructive/5 p-4 text-sm leading-6 text-ink" role="alert">
          We couldn’t save your request. Please try again, call <a className="font-semibold underline" href={business.phoneHref}>{business.phoneDisplay}</a>, or email <a className="font-semibold underline" href={`mailto:${business.email}`}>{business.email}</a>.
        </div>
      ) : null}

      <button type="submit" className="button-primary mt-8 w-full sm:w-auto" disabled={status === "submitting"}>
        {status === "submitting" ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <ArrowUpRight className="size-4" aria-hidden="true" />}
        {status === "submitting" ? "Sending Request…" : "Request My Quote"}
      </button>
    </form>
  );
}

function FormField({ label, error, required = false, children }: { label: string; error?: string | undefined; required?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">
        {label} {required ? <span className="text-orange" aria-hidden="true">*</span> : null}
      </span>
      {children}
      {error ? <span className="mt-2 block text-xs font-medium text-destructive" role="alert">{error}</span> : null}
    </label>
  );
}
