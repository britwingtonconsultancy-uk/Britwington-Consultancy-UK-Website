"use client";

import * as React from "react";
import { useActionState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

import { subscribeToNewsletter } from "@/app/actions/contact";
import type { FormState } from "@/lib/schemas";

const initialState: FormState = { status: "idle", message: "" };

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(
    subscribeToNewsletter,
    initialState
  );
  const inputId = React.useId();

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex items-center gap-3 rounded-xl border border-gold-500/30 bg-gold-500/10 px-5 py-4 text-sm text-white"
      >
        <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-gold-400" />
        {state.message}
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-2.5">
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={state.status === "error" ? `${inputId}-error` : undefined}
          className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-navy-300/60 outline-none transition-colors focus-visible:border-gold-500/60 focus-visible:ring-3 focus-visible:ring-gold-500/30 aria-invalid:border-red-400/60"
        />

        {/* Honeypot — hidden from users and from assistive technology. */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor={`${inputId}-company`}>Company</label>
          <input
            id={`${inputId}-company`}
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold-500 px-6 text-sm font-semibold text-navy-950 outline-none transition-all duration-300 hover:bg-gold-400 focus-visible:ring-3 focus-visible:ring-gold-300/60 disabled:pointer-events-none disabled:opacity-70"
        >
          {pending ? (
            <>
              <Loader2 aria-hidden="true" className="size-4 animate-spin" />
              Subscribing
            </>
          ) : (
            <>
              Subscribe
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </button>
      </div>

      <p aria-live="polite" className="min-h-5 text-xs">
        {state.status === "error" ? (
          <span id={`${inputId}-error`} className="text-red-300">
            {state.message}
          </span>
        ) : (
          <span className="text-navy-300">
            We&apos;ll only email you about registration, recruitment and visa updates.
          </span>
        )}
      </p>
    </form>
  );
}
