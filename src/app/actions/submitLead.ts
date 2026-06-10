"use server";

import crypto from "crypto";
import sql from "@/lib/db";
import { sendBetaVerificationEmail } from "@/lib/email/sendBetaVerificationEmail";

// ---------------------------------------------------------------------------
// Token helpers
// ---------------------------------------------------------------------------

const VERIFICATION_TTL_HOURS = 24;

function generateVerificationToken(): { rawToken: string; tokenHash: string } {
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  return { rawToken, tokenHash };
}

function verificationExpiresAt(): Date {
  return new Date(Date.now() + VERIFICATION_TTL_HOURS * 60 * 60 * 1000);
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface LeadInput {
  name: string;
  email: string;
  companyName?: string;
  businessType?: string;
  alreadyAcceptsBtc?: boolean;
  message?: string;
}

export type LeadResult =
  | { success: true }
  | { success: false; error: string };

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(input: LeadInput): string | null {
  if (!input.name || input.name.trim().length === 0) {
    return "El nombre es obligatorio.";
  }
  if (!input.email || input.email.trim().length === 0) {
    return "El correo electrónico es obligatorio.";
  }
  if (!EMAIL_RE.test(input.email.trim())) {
    return "El correo electrónico no tiene un formato válido.";
  }
  if (input.message && input.message.length > 500) {
    return "El mensaje no puede superar los 500 caracteres.";
  }
  return null;
}

// ---------------------------------------------------------------------------
// Server Action
// ---------------------------------------------------------------------------

export async function submitLead(input: LeadInput): Promise<LeadResult> {
  // 1. Validate at the server boundary before touching the DB.
  const validationError = validate(input);
  if (validationError) {
    return { success: false, error: validationError };
  }

  // 2. Generate a secure one-time verification token before touching the DB.
  //    Only the SHA-256 hash is stored; the raw token travels only via email link.
  const { rawToken, tokenHash } = generateVerificationToken();
  const expiresAt = verificationExpiresAt();
  const email = input.email.trim().toLowerCase();

  // 3. Insert lead with token fields. Guard: DATABASE_URL is checked inside
  //    sql initialisation, but we catch the init error here so the client
  //    gets a friendly message.
  try {
    await sql`
      INSERT INTO beta_leads
        (name, email, company_name, business_type, already_accepts_btc, message,
         verification_token_hash, verification_expires_at)
      VALUES (
        ${input.name.trim()},
        ${email},
        ${input.companyName?.trim() ?? null},
        ${input.businessType?.trim() ?? null},
        ${input.alreadyAcceptsBtc ?? false},
        ${input.message?.trim() ?? null},
        ${tokenHash},
        ${expiresAt.toISOString()}
      )
    `;
  } catch (err: unknown) {
    // PostgreSQL unique_violation error code
    if (isPostgresError(err) && err.code === "23505") {
      return {
        success: false,
        error:
          "Ya tenemos tu solicitud registrada con ese correo. " +
          "Te contactaremos pronto.",
      };
    }

    // Log the real error server-side only — never send raw DB errors to clients.
    console.error("[submitLead] Database error:", err);
    return {
      success: false,
      error:
        "Ocurrió un error al registrar tu solicitud. " +
        "Por favor intenta de nuevo o escríbenos a hola@floweypay.com.",
    };
  }

  // 4. Send verification email. Failure is logged but must not surface a DB
  //    error to the user — the lead record already exists and the token is
  //    valid, so the user can request a resend later (Phase 2).
  try {
    await sendBetaVerificationEmail({ to: email, rawToken });
  } catch (emailErr) {
    console.error("[submitLead] Failed to send verification email:", emailErr);
  }

  return { success: true };
}

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------

interface PostgresError {
  code: string;
  message: string;
}

function isPostgresError(err: unknown): err is PostgresError {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    typeof (err as Record<string, unknown>).code === "string"
  );
}
