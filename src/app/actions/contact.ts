"use server";

import { headers } from "next/headers";

import {
  consultationSchema,
  newsletterSchema,
  type FormState,
} from "@/lib/schemas";
import { checkRateLimit } from "@/lib/rate-limit";
import { deliverConsultation, deliverNewsletterSignup } from "@/lib/delivery";

async function clientKey() {
  const headerList = await headers();
  // `x-forwarded-for` is set by Vercel and most reverse proxies; the fallback
  // simply groups unknown clients together rather than failing open per-request.
  const forwarded = headerList.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || headerList.get("x-real-ip") || "unknown";
}

export async function submitConsultation(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = consultationSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    profession: formData.get("profession"),
    destination: formData.get("destination"),
    topic: formData.get("topic"),
    message: formData.get("message"),
    consent: formData.get("consent") === "on" || formData.get("consent") === "true",
    company: formData.get("company") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  // Honeypot tripped — respond exactly like a success so bots learn nothing.
  if (parsed.data.company) {
    return { status: "success", message: "Thank you — your enquiry has been received." };
  }

  const limit = await checkRateLimit(`consultation:${await clientKey()}`, {
    max: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!limit.allowed) {
    return {
      status: "error",
      message:
        "You've sent several enquiries in a short space of time. Please wait a few minutes, or call us directly.",
    };
  }

  try {
    await deliverConsultation(parsed.data);
  } catch (error) {
    console.error("[consultation] delivery failed", error);
    return {
      status: "error",
      message:
        "Something went wrong sending your enquiry. Please email admin@britwington.com or call us and we'll pick it up straight away.",
    };
  }

  return {
    status: "success",
    message: "Thank you — your enquiry has been received.",
  };
}

export async function subscribeToNewsletter(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
    company: formData.get("company") ?? "",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please check your email address.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  if (parsed.data.company) {
    return { status: "success", message: "You're subscribed. Thank you." };
  }

  const limit = await checkRateLimit(`newsletter:${await clientKey()}`, {
    max: 5,
    windowMs: 10 * 60 * 1000,
  });

  if (!limit.allowed) {
    return {
      status: "error",
      message: "Too many attempts. Please try again shortly.",
    };
  }

  try {
    await deliverNewsletterSignup(parsed.data.email);
  } catch (error) {
    console.error("[newsletter] delivery failed", error);
    return {
      status: "error",
      message: "We couldn't complete your subscription. Please try again shortly.",
    };
  }

  return { status: "success", message: "You're subscribed. Thank you." };
}
