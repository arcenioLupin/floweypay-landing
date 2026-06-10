/**
 * sendBetaVerificationEmail
 *
 * Sends (or logs) the "confirm your email" message to a new beta lead.
 *
 * Behaviour is controlled by the EMAIL_MODE environment variable:
 *
 *   EMAIL_MODE=console  (default)
 *     Logs the verification URL to stdout.
 *     If DEBUG_EMAIL=true, also logs the full subject / text / HTML.
 *     Safe for local development and CI — no SMTP credentials required.
 *
 *   EMAIL_MODE=live
 *     Sends a real email via Zoho SMTP using nodemailer.
 *     Requires the following env vars in .env.local / deployment:
 *       ZOHO_SMTP_HOST      (default: smtp.zoho.com)
 *       ZOHO_SMTP_PORT      (default: 587)
 *       ZOHO_SMTP_SECURE    (default: false — use STARTTLS on port 587)
 *       ZOHO_SMTP_USER      (required)
 *       ZOHO_SMTP_PASS      (required)
 *       ZOHO_FROM_NAME      (default: FloweyPay)
 *       ZOHO_FROM_EMAIL     (default: ZOHO_SMTP_USER)
 */

import nodemailer from "nodemailer";
import { betaVerificationTemplate } from "./templates/betaVerification";

// ---------------------------------------------------------------------------
// Public types
// ---------------------------------------------------------------------------

export interface BetaVerificationEmailParams {
  to: string;
  rawToken: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function buildVerificationUrl(rawToken: string): string {
  const base =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ??
    "http://localhost:3000";
  return `${base}/verify-email?token=${encodeURIComponent(rawToken)}`;
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `[sendBetaVerificationEmail] Missing required env var: ${name}. ` +
        "Check your .env.local or deployment environment."
    );
  }
  return value;
}

function createZohoTransport() {
  const host = process.env.ZOHO_SMTP_HOST ?? "smtp.zoho.com";
  const port = Number(process.env.ZOHO_SMTP_PORT ?? "587");
  const secure = (process.env.ZOHO_SMTP_SECURE ?? "false") === "true";
  const user = requireEnv("ZOHO_SMTP_USER");
  const pass = requireEnv("ZOHO_SMTP_PASS");

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export async function sendBetaVerificationEmail(
  params: BetaVerificationEmailParams
): Promise<void> {
  const { to, rawToken } = params;

  const verificationUrl = buildVerificationUrl(rawToken);
  const { subject, text, html } = betaVerificationTemplate({ verificationUrl });

  const emailMode = process.env.EMAIL_MODE ?? "console";

  // ── Console mode (Phase 1 / local dev) ────────────────────────────────────
  if (emailMode === "console") {
    console.log(
      [
        "[sendBetaVerificationEmail] console mode",
        `  to:  ${to}`,
        `  url: ${verificationUrl}`,
      ].join("\n")
    );
    if (process.env.DEBUG_EMAIL === "true") {
      console.log("  subject:", subject);
      console.log("  text:\n", text);
      console.log("  html:\n", html);
    }
    return;
  }

  // ── Live SMTP mode ─────────────────────────────────────────────────────────
  if (emailMode === "live") {
    const transporter = createZohoTransport();

    const fromName = process.env.ZOHO_FROM_NAME ?? "FloweyPay";
    const fromEmail =
      process.env.ZOHO_FROM_EMAIL ?? requireEnv("ZOHO_SMTP_USER");

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to,
      subject,
      text,
      html,
    });

    return;
  }

  // ── Unknown mode ───────────────────────────────────────────────────────────
  throw new Error(
    `[sendBetaVerificationEmail] EMAIL_MODE="${emailMode}" is not supported. ` +
      'Expected "console" or "live".'
  );
}

