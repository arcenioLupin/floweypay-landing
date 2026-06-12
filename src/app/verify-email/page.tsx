/**
 * /verify-email — Beta lead email verification page.
 *
 * Flow:
 *   1. Read `?token` from the URL search params.
 *   2. SHA-256 hash the raw token and look it up in beta_leads.
 *   3. Branch:
 *      a. No token param            → show "invalid link" error.
 *      b. No matching row           → show "invalid link" error.
 *      c. Token expired             → show "link expired" error.
 *      d. Already verified          → show "already verified" info.
 *      e. Valid                     → update DB, show success.
 *
 * This is a server component — all DB access runs on the server.
 * No client JS required for the verification action itself.
 */

import crypto from "crypto";
import { Suspense } from "react";
import type { Metadata } from "next";
import sql from "@/lib/db";
import { sendBetaAccessReadyEmail } from "@/lib/email/sendBetaAccessReadyEmail";

export const metadata: Metadata = {
  title: "Verificación de correo | FloweyPay",
};

// ---------------------------------------------------------------------------
// DB helpers
// ---------------------------------------------------------------------------

interface BetaLead {
  name: string;
  email: string;
  email_verified: boolean;
  verification_expires_at: Date | null;
}

async function findLeadByTokenHash(
  tokenHash: string
): Promise<BetaLead | null> {
  const rows = await sql<BetaLead[]>`
    SELECT name, email, email_verified, verification_expires_at
    FROM   beta_leads
    WHERE  verification_token_hash = ${tokenHash}
    LIMIT  1
  `;
  return rows[0] ?? null;
}

// Drive the UPDATE by token hash so the row is identified without needing
// to pass the BIGSERIAL id as a parameter (postgres.js does not accept bigint).
async function markLeadVerified(tokenHash: string): Promise<void> {
  await sql`
    UPDATE beta_leads
    SET
      email_verified           = TRUE,
      status                   = 'verified',
      verified_at              = NOW(),
      verification_token_hash  = NULL
    WHERE  verification_token_hash = ${tokenHash}
      AND  email_verified = FALSE
  `;
}

// ---------------------------------------------------------------------------
// Verification logic
// ---------------------------------------------------------------------------

type VerifyResult =
  | { kind: "success" }
  | { kind: "already_verified" }
  | { kind: "expired" }
  | { kind: "invalid" };

async function verifyToken(rawToken: string): Promise<VerifyResult> {
  const tokenHash = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  const lead = await findLeadByTokenHash(tokenHash);

  if (!lead) {
    return { kind: "invalid" };
  }

  if (lead.email_verified) {
    return { kind: "already_verified" };
  }

  if (
    !lead.verification_expires_at ||
    new Date(lead.verification_expires_at) < new Date()
  ) {
    return { kind: "expired" };
  }

  await markLeadVerified(tokenHash);

  try {
    await sendBetaAccessReadyEmail({
      to: lead.email,
      name: lead.name,
    });
  } catch (err) {
    console.error("[verify-email] Access-ready email failed:", err);
  }

  return { kind: "success" };
}

// ---------------------------------------------------------------------------
// UI components
// ---------------------------------------------------------------------------

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--flowey-bg)",
        padding: "24px",
      }}
    >
      <div
        style={{
          background: "var(--flowey-surface)",
          border: "1px solid var(--flowey-border)",
          borderRadius: "16px",
          padding: "40px 36px",
          maxWidth: "480px",
          width: "100%",
          textAlign: "center",
          color: "var(--flowey-text)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function SuccessView() {
  return (
    <Card>
      <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
      <h1 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "12px" }}>
        ¡Correo verificado!
      </h1>
        <p style={{ color: "var(--flowey-muted)", lineHeight: 1.6 }}>
          Tu acceso beta a FloweyPay ha sido activado. Revisa tu bandeja de entrada para
          ingresar a la plataforma.
        </p>
    </Card>
  );
}

function AlreadyVerifiedView() {
  return (
    <Card>
      <div style={{ fontSize: "48px", marginBottom: "16px" }}>ℹ️</div>
      <h1 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "12px" }}>
        Correo ya verificado
      </h1>
      <p style={{ color: "var(--flowey-muted)", lineHeight: 1.6 }}>
        Este correo ya fue verificado anteriormente. No necesitas hacer nada
        más.
      </p>
    </Card>
  );
}

function ExpiredView() {
  return (
    <Card>
      <div style={{ fontSize: "48px", marginBottom: "16px" }}>⏰</div>
      <h1 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "12px" }}>
        Enlace expirado
      </h1>
      <p style={{ color: "var(--flowey-muted)", lineHeight: 1.6 }}>
        Este enlace de verificación ha expirado (válido por 24 horas).
        {/* Phase 2: add a "Resend verification email" button here. */}
      </p>
      <p
        style={{
          marginTop: "16px",
          fontSize: "14px",
          color: "var(--flowey-muted)",
        }}
      >
        Escríbenos a{" "}
        <a
          href="mailto:hola@floweypay.com"
          style={{ color: "var(--flowey-primary)" }}
        >
          hola@floweypay.com
        </a>{" "}
        y te enviaremos un nuevo enlace.
      </p>
    </Card>
  );
}

function InvalidView() {
  return (
    <Card>
      <div style={{ fontSize: "48px", marginBottom: "16px" }}>❌</div>
      <h1 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "12px" }}>
        Enlace inválido
      </h1>
      <p style={{ color: "var(--flowey-muted)", lineHeight: 1.6 }}>
        Este enlace de verificación no es válido o ya fue utilizado.
      </p>
      <p
        style={{
          marginTop: "16px",
          fontSize: "14px",
          color: "var(--flowey-muted)",
        }}
      >
        Si crees que esto es un error, escríbenos a{" "}
        <a
          href="mailto:hola@floweypay.com"
          style={{ color: "var(--flowey-primary)" }}
        >
          hola@floweypay.com
        </a>
        .
      </p>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

interface VerifyEmailPageProps {
  searchParams: Promise<{ token?: string }>;
}

async function VerifyEmailContent({ rawToken }: { rawToken: string | undefined }) {
  if (!rawToken || rawToken.trim().length === 0) {
    return <InvalidView />;
  }

  let result: VerifyResult;
  try {
    result = await verifyToken(rawToken.trim());
  } catch (err) {
    console.error("[verify-email] Unexpected error:", err);
    return <InvalidView />;
  }

  switch (result.kind) {
    case "success":
      return <SuccessView />;
    case "already_verified":
      return <AlreadyVerifiedView />;
    case "expired":
      return <ExpiredView />;
    default:
      return <InvalidView />;
  }
}

export default async function VerifyEmailPage({
  searchParams,
}: VerifyEmailPageProps) {
  const params = await searchParams;
  const rawToken = params.token;

  return (
    <Suspense fallback={<Card><p style={{ color: "var(--flowey-muted)" }}>Verificando...</p></Card>}>
      <VerifyEmailContent rawToken={rawToken} />
    </Suspense>
  );
}
