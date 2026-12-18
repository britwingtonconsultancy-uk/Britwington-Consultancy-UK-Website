import { z } from "zod";

import { services } from "@/lib/data/services";

/** Service slugs plus a catch-all, used to populate and validate the enquiry select. */
export const enquiryTopics = [
  ...services.map((service) => service.slug),
  "general",
] as const;

export const professions = [
  "Nurse / Midwife",
  "Doctor / General Physician",
  "Physiotherapist",
  "Radiographer",
  "Sonographer",
  "Biomedical / Medical Laboratory Scientist",
  "Psychologist",
  "Podiatrist",
  "Occupational Therapist",
  "Dietitian",
  "Speech & Language Therapist",
  "Paramedic",
  "Healthcare Student",
  "Other healthcare professional",
] as const;

export const destinations = [
  "United Kingdom",
  "Ireland",
  "New Zealand",
  "Not sure yet (I'd like advice)",
] as const;

export const consultationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "That name looks too long. Please shorten it."),

  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(160, "That email address looks too long."),

  phone: z
    .string()
    .trim()
    .max(32, "That phone number looks too long.")
    // Permissive on purpose: international candidates write numbers many ways.
    .regex(/^[+()\d\s-]*$/, "Please use digits, spaces, and + ( ) - only.")
    .optional()
    .or(z.literal("")),

  profession: z.enum(professions, {
    message: "Please select your profession.",
  }),

  destination: z.enum(destinations, {
    message: "Please choose where you'd like to work or study.",
  }),

  topic: z.enum(enquiryTopics, {
    message: "Please choose what you need help with.",
  }),

  message: z
    .string()
    .trim()
    .min(20, "Please give us at least a sentence or two so we can help properly.")
    .max(2000, "Please keep your message under 2,000 characters."),

  consent: z.literal(true, {
    message: "Please confirm you're happy for us to contact you.",
  }),

  /**
   * Honeypot. Real users never see this field, so any value at all means the
   * submission came from a bot. Validated as empty rather than filtered later.
   */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address.")
    .max(160, "That email address looks too long."),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export type FormState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Field-level errors keyed by input name, mirrored back into the form. */
  fieldErrors?: Record<string, string[]>;
};
