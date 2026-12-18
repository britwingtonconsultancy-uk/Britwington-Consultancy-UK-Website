"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { submitConsultation } from "@/app/actions/contact";
import {
  consultationSchema,
  destinations,
  professions,
  type ConsultationInput,
} from "@/lib/schemas";
import { services } from "@/lib/data/services";

const CATEGORY_GROUPS = [
  { label: "New Zealand (allied health)", category: "new-zealand" as const },
  { label: "Professional registration", category: "registration" as const },
  { label: "Recruitment & career", category: "recruitment" as const },
];

/* ------------------------------------------------------------------ field --- */

function FieldShell({
  id,
  label,
  error,
  hint,
  required,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: FieldError;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const describedBy =
    [error ? `${id}-error` : null, hint ? `${id}-hint` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-gold-600 dark:text-gold-400">
            *
          </span>
        ) : (
          <span className="ml-1.5 text-xs font-normal text-muted-foreground">
            (optional)
          </span>
        )}
      </label>

      {/* Cloned so every control inherits the same a11y wiring without repetition. */}
      {React.isValidElement(children)
        ? React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
            id,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": describedBy,
          })
        : children}

      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p
          id={`${id}-error`}
          className="flex items-start gap-1.5 text-xs font-medium text-destructive"
        >
          <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
          {error.message}
        </p>
      ) : null}
    </div>
  );
}

const controlClass =
  "h-12 w-full rounded-xl border border-input bg-background px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-gold-500/60 focus-visible:ring-3 focus-visible:ring-gold-500/25 aria-invalid:border-destructive aria-invalid:ring-destructive/20";

/* ------------------------------------------------------------------- form --- */

export function ConsultationForm({
  /** Preselects the enquiry topic when linked from a service page. */
  defaultTopic = "general",
  className,
}: {
  defaultTopic?: string;
  className?: string;
}) {
  const router = useRouter();
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [pending, startTransition] = React.useTransition();
  const errorRef = React.useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ConsultationInput>({
    resolver: zodResolver(consultationSchema),
    mode: "onBlur",
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      message: "",
      topic: defaultTopic as ConsultationInput["topic"],
      company: "",
    },
  });

  const onSubmit = handleSubmit((values) => {
    setServerError(null);

    startTransition(async () => {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        formData.append(key, value === true ? "true" : String(value ?? ""));
      });

      const result = await submitConsultation(
        { status: "idle", message: "" },
        formData
      );

      if (result.status === "success") {
        router.push("/thank-you");
        return;
      }

      // Server-side validation is authoritative; reflect anything it rejected
      // back onto the matching field so the user sees it in context.
      if (result.fieldErrors) {
        Object.entries(result.fieldErrors).forEach(([field, messages]) => {
          if (messages?.[0]) {
            setError(field as keyof ConsultationInput, {
              type: "server",
              message: messages[0],
            });
          }
        });
      }

      setServerError(result.message);
      requestAnimationFrame(() => errorRef.current?.focus());
    });
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={cn(
        "flex flex-col gap-6 rounded-3xl border border-border/70 bg-card p-6 shadow-[0_24px_70px_-40px_rgba(10,22,40,0.5)] sm:p-9",
        className
      )}
    >
      <div>
        <h2 className="font-display text-2xl tracking-[-0.01em] text-foreground">
          Request your free consultation
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Tell us where you are in your journey and we&apos;ll come back to you with
          clear, practical next steps. Fields marked{" "}
          <span aria-hidden="true" className="text-gold-600 dark:text-gold-400">
            *
          </span>
          <span className="sr-only">with an asterisk</span> are required.
        </p>
      </div>

      {serverError ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive outline-none focus-visible:ring-3 focus-visible:ring-destructive/30"
        >
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <p>{serverError}</p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldShell id="fullName" label="Full name" required error={errors.fullName}>
          <input
            {...register("fullName")}
            type="text"
            autoComplete="name"
            placeholder="Jane Okoro"
            className={controlClass}
          />
        </FieldShell>

        <FieldShell id="email" label="Email address" required error={errors.email}>
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={controlClass}
          />
        </FieldShell>

        <FieldShell
          id="phone"
          label="Phone or WhatsApp"
          error={errors.phone}
          hint="Include your country code so we can reach you."
        >
          <input
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            placeholder="+44 7700 900000"
            className={controlClass}
          />
        </FieldShell>

        <FieldShell
          id="profession"
          label="Your profession"
          required
          error={errors.profession}
        >
          <select {...register("profession")} defaultValue="" className={controlClass}>
            <option value="" disabled>
              Select your profession
            </option>
            {professions.map((profession) => (
              <option key={profession} value={profession}>
                {profession}
              </option>
            ))}
          </select>
        </FieldShell>

        <FieldShell
          id="destination"
          label="Where do you want to go?"
          required
          error={errors.destination}
        >
          <select {...register("destination")} defaultValue="" className={controlClass}>
            <option value="" disabled>
              Select a destination
            </option>
            {destinations.map((destination) => (
              <option key={destination} value={destination}>
                {destination}
              </option>
            ))}
          </select>
        </FieldShell>

        <FieldShell
          id="topic"
          label="What do you need help with?"
          required
          error={errors.topic}
        >
          <select {...register("topic")} className={controlClass}>
            <option value="general">General enquiry</option>
            {CATEGORY_GROUPS.map((group) => (
              <optgroup key={group.category} label={group.label}>
                {services
                  .filter((service) => service.category === group.category)
                  .map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.title}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </FieldShell>
      </div>

      <FieldShell
        id="message"
        label="Tell us about your situation"
        required
        error={errors.message}
        hint="Your qualification, years of experience, and where you've got to so far. The more context, the more useful our reply."
      >
        <textarea
          {...register("message")}
          rows={5}
          placeholder="I qualified as a physiotherapist in 2019 and I'd like to understand what HCPC registration involves…"
          className={cn(controlClass, "h-auto resize-y py-3.5 leading-relaxed")}
        />
      </FieldShell>

      {/* Honeypot — hidden from users and from assistive technology. */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="company">Company</label>
        <input
          {...register("company")}
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input
            {...register("consent")}
            type="checkbox"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-4.5 shrink-0 rounded border-input accent-gold-500 outline-none focus-visible:ring-3 focus-visible:ring-gold-500/40"
          />
          <span>
            I&apos;m happy for Britwington Consultancy UK Ltd to contact me about my
            enquiry. Read our{" "}
            <Link
              href="/legal/privacy-policy"
              className="font-medium text-foreground underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        {errors.consent ? (
          <p
            id="consent-error"
            className="flex items-start gap-1.5 text-xs font-medium text-destructive"
          >
            <AlertCircle aria-hidden="true" className="mt-px size-3.5 shrink-0" />
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-8 text-[0.95rem] font-semibold text-white outline-none transition-all duration-300 hover:bg-navy-800 hover:shadow-[0_14px_40px_-16px_rgba(10,22,40,0.8)] focus-visible:ring-3 focus-visible:ring-navy-500/50 disabled:pointer-events-none disabled:opacity-70 dark:bg-gold-500 dark:text-navy-950 dark:hover:bg-gold-400"
      >
        {pending ? (
          <>
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            Sending your enquiry
          </>
        ) : (
          <>
            Send my enquiry
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        We typically reply within one working day. Your details are never sold or
        shared with third parties.
      </p>
    </form>
  );
}
