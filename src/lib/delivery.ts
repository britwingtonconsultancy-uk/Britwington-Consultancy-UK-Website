import "server-only";

import { company } from "@/lib/data/company";
import { getServiceBySlug } from "@/lib/data/services";
import type { ConsultationInput } from "@/lib/schemas";

/**
 * Form delivery.
 *
 * Ships with a provider-agnostic implementation: if `RESEND_API_KEY` is set,
 * enquiries are emailed to `CONTACT_INBOX` (falling back to the company address);
 * otherwise they are logged so the form is fully testable in development without
 * any third-party account.
 *
 * To use a different provider, replace `sendEmail` — nothing else needs to change.
 * See docs/DEPLOYMENT.md for the environment variables involved.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

const inbox = process.env.CONTACT_INBOX || company.email;
const fromAddress = process.env.CONTACT_FROM || "Britwington Website <onboarding@resend.dev>";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendEmail({
  to,
  subject,
  html,
  replyTo,
}: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Development / preview fallback. The submission still succeeds so the full
    // journey (validation, success state, thank-you page) can be exercised.
    console.info(
      `[delivery] RESEND_API_KEY not set, logging instead of sending.\nTo: ${to}\nSubject: ${subject}\nReply-To: ${replyTo ?? "n/a"}`
    );
    return;
  }

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [to],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!response.ok) {
    throw new Error(
      `Email provider responded ${response.status}: ${await response.text()}`
    );
  }
}

export async function deliverConsultation(data: ConsultationInput) {
  const topicLabel =
    data.topic === "general"
      ? "General enquiry"
      : getServiceBySlug(data.topic)?.title ?? data.topic;

  const rows: [string, string][] = [
    ["Name", data.fullName],
    ["Email", data.email],
    ["Phone", data.phone || "Not provided"],
    ["Profession", data.profession],
    ["Destination", data.destination],
    ["Enquiry about", topicLabel],
  ];

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:640px">
      <h2 style="margin:0 0 4px;font-size:18px">New consultation request</h2>
      <p style="margin:0 0 20px;color:#64748b;font-size:13px">
        Submitted via britwington.com
      </p>
      <table style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 12px 8px 0;color:#64748b;white-space:nowrap;vertical-align:top">${label}</td>
            <td style="padding:8px 0;color:#0f172a"><strong>${escapeHtml(value)}</strong></td>
          </tr>`
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px;font-size:14px;color:#64748b">Message</h3>
      <p style="margin:0;font-size:14px;line-height:1.6;color:#0f172a;white-space:pre-wrap">${escapeHtml(
        data.message
      )}</p>
    </div>
  `;

  await sendEmail({
    to: inbox,
    subject: `Consultation request from ${data.fullName} (${topicLabel})`,
    html,
    replyTo: data.email,
  });
}

export async function deliverNewsletterSignup(email: string) {
  await sendEmail({
    to: inbox,
    subject: `Newsletter signup: ${email}`,
    html: `<p style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:14px">
      New newsletter subscriber: <strong>${escapeHtml(email)}</strong>
    </p>`,
    replyTo: email,
  });
}
