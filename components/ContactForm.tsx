"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { ChevronDown, Send } from "lucide-react";
import { submitEnquiry } from "@/app/actions/public";
import { site, telHref } from "@/data/site";
import { onServiceRequest } from "@/lib/serviceRequest";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export interface ServiceOption {
  value: string;
  label: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emptyForm: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const fieldClass =
  "w-full rounded-[10px] border bg-white/[0.04] px-4 py-3.5 text-[0.9375rem] tracking-[-0.01em] text-white placeholder:text-white/30 " +
  "transition-[border-color,background-color,box-shadow] duration-300 outline-none " +
  "focus:border-accent focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(15,98,254,0.18)]";

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (
    values.phone.trim() &&
    values.phone.trim().replace(/\D/g, "").length < 7
  ) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (!values.message.trim()) {
    errors.message = "Please tell us what you need help with.";
  } else if (values.message.trim().length < 10) {
    errors.message = "A little more detail helps us respond accurately.";
  }

  return errors;
}

export function ContactForm({
  serviceOptions,
}: {
  serviceOptions: ServiceOption[];
}) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [highlightService, setHighlightService] = useState(false);

  /* A "Learn more" click in the services grid pre-selects the service here. */
  useEffect(() => {
    return onServiceRequest((serviceId) => {
      setStatus("idle");
      setValues((current) => ({ ...current, service: serviceId }));
      setHighlightService(true);
      window.setTimeout(() => setHighlightService(false), 2200);
    });
  }, []);

  const update = useCallback(
    <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
      setValues((current) => ({ ...current, [key]: value }));
      setErrors((current) =>
        current[key] ? { ...current, [key]: undefined } : current,
      );
    },
    [],
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      const field = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstError}"]`,
      );
      field?.focus();
      return;
    }

    setStatus("submitting");

    try {
      // Stored in Supabase and surfaced in /dashboard/enquiries. When Supabase
      // isn't configured the action still succeeds, so the visitor is never
      // shown a failure for a setup step that isn't theirs.
      const selected = serviceOptions.find(
        (option) => option.value === values.service,
      );

      const result = await submitEnquiry({
        name: values.name,
        email: values.email,
        phone: values.phone,
        service: selected?.label ?? values.service,
        message: values.message,
      });

      if (!result.ok) {
        setSubmitError(result.message ?? "Something went wrong.");
        setStatus("idle");
        return;
      }

      setStatus("success");
    } catch {
      setSubmitError(
        "We couldn't send that just now. Please call us instead and we'll sort it out.",
      );
      setStatus("idle");
    }
  };

  const firstName = values.name.trim().split(" ")[0] || "there";

  if (status === "success") {
    return (
      <div
        className="flex min-h-[30rem] flex-col items-center justify-center rounded-[16px] border border-white/[0.1] bg-white/[0.03] p-10 text-center backdrop-blur-xl"
        role="status"
        aria-live="polite"
      >
        <span className="flex size-16 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
          <svg
            viewBox="0 0 24 24"
            className="size-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              d="M5 12.5 10 17.5 19 7.5"
              className="text-accent"
              stroke="currentColor"
              style={{
                strokeDasharray: 30,
                strokeDashoffset: 30,
                animation: "jj-draw 0.6s var(--ease-out-expo) 0.15s forwards",
              }}
            />
          </svg>
        </span>

        <h3 className="type-h3 mt-7 text-white">Thanks, {firstName}.</h3>
        <p className="type-body mt-3 max-w-sm text-white/55">
          Your enquiry has been received. We&rsquo;ll get back to you with the
          next step. Need help right away? Call{" "}
          <a
            href={telHref}
            className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-accent"
          >
            {site.phoneDisplay}
          </a>
          .
        </p>

        <button
          type="button"
          onClick={() => {
            setValues(emptyForm);
            setErrors({});
            setStatus("idle");
          }}
          className="mt-8 text-[0.875rem] font-medium text-white/60 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="rounded-[16px] border border-white/[0.1] bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          id={`${uid}-name`}
          name="name"
          label="Name"
          placeholder="Your full name"
          autoComplete="name"
          required
          value={values.name}
          error={errors.name}
          onChange={(value) => update("name", value)}
        />

        <Field
          id={`${uid}-email`}
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          required
          value={values.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
        />

        <Field
          id={`${uid}-phone`}
          name="phone"
          type="tel"
          label="Phone"
          hint="Optional"
          placeholder="0800 000 0000"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(value) => update("phone", value)}
        />

        {/* Service picker */}
        <div>
          <label
            htmlFor={`${uid}-service`}
            className="type-eyebrow block text-white/55"
          >
            Service
          </label>
          <div className="relative mt-2.5">
            <select
              id={`${uid}-service`}
              name="service"
              value={values.service}
              onChange={(event) => update("service", event.target.value)}
              className={cn(
                fieldClass,
                "appearance-none pr-11 [&>option]:bg-ink-raised [&>option]:text-white",
                values.service ? "text-white" : "text-white/40",
                highlightService
                  ? "border-accent shadow-[0_0_0_3px_rgba(15,98,254,0.22)]"
                  : "border-white/[0.12]",
              )}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-white/40"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <label
            htmlFor={`${uid}-message`}
            className="type-eyebrow text-white/55"
          >
            Message
          </label>
          <span className="text-[0.6875rem] text-white/30">Required</span>
        </div>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Tell us what's happening with your device or what you need set up."
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? `${uid}-message-error` : undefined}
          className={cn(
            fieldClass,
            "mt-2.5 resize-y",
            errors.message ? "border-danger/70" : "border-white/[0.12]",
          )}
        />
        {errors.message ? (
          <p
            id={`${uid}-message-error`}
            className="mt-2 text-[0.8125rem] text-danger"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      {submitError ? (
        <p
          role="alert"
          className="mt-5 rounded-[10px] border border-danger/40 bg-danger/10 px-4 py-3 text-[0.8125rem] text-danger"
        >
          {submitError}
        </p>
      ) : null}

      <div className="mt-7 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.75rem] leading-relaxed text-white/35">
          We&rsquo;ll only use your details to respond to this enquiry.
        </p>

        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
          <Send
            className="size-[16px] transition-transform duration-300 group-hover/btn:translate-x-0.5"
            aria-hidden="true"
          />
        </Button>
      </div>
    </form>
  );
}

interface FieldProps {
  id: string;
  name: keyof FormValues;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email";
  required?: boolean;
  hint?: string;
}

function Field({
  id,
  name,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  required,
  hint,
}: FieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="type-eyebrow text-white/55">
          {label}
        </label>
        {hint ? (
          <span className="text-[0.6875rem] text-white/30">{hint}</span>
        ) : null}
      </div>

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-required={required ? "true" : undefined}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          fieldClass,
          "mt-2.5",
          error ? "border-danger/70" : "border-white/[0.12]",
        )}
      />

      {error ? (
        <p id={`${id}-error`} className="mt-2 text-[0.8125rem] text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
