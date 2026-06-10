/**
 * Beta lead verification email template.
 *
 * Returns a subject, plain-text body and an inline-CSS HTML body
 * suitable for transactional email clients (Zoho, Gmail, Outlook, etc.).
 *
 * No external assets — the logo is rendered as styled text so the email
 * renders correctly even when images are blocked.
 */

export interface BetaVerificationTemplateParams {
  verificationUrl: string;
}

export interface EmailTemplate {
  subject: string;
  text: string;
  html: string;
}

export function betaVerificationTemplate(
  params: BetaVerificationTemplateParams
): EmailTemplate {
  const { verificationUrl } = params;

  // ── Subject ──────────────────────────────────────────────────────────────

  const subject = "Confirma tu correo para acceder a la beta de FloweyPay";

  // ── Plain-text fallback ───────────────────────────────────────────────────

  const text = [
    "FloweyPay · BTC Payment Links para negocios",
    "============================================",
    "",
    "Hola,",
    "",
    "Gracias por solicitar acceso a la beta de FloweyPay.",
    "",
    "FloweyPay te permite crear y gestionar links de pago en Bitcoin para",
    "tu negocio de forma sencilla — sin intermediarios.",
    "",
    "Solo falta un paso: confirmar tu correo electrónico.",
    "",
    "Haz clic en el siguiente enlace (válido por 24 horas):",
    verificationUrl,
    "",
    "Si no solicitaste acceso a FloweyPay, puedes ignorar este mensaje",
    "con total seguridad.",
    "",
    "— El equipo de FloweyPay",
    "hola@floweypay.com",
  ].join("\n");

  // ── HTML body ─────────────────────────────────────────────────────────────
  // Rules:
  //   • Inline CSS only — no <style> blocks (Gmail strips them).
  //   • Max width 600 px, centred via margin: 0 auto.
  //   • White background, grey footer.
  //   • Blue CTA (#2563eb) matching FloweyPay brand token --flowey-primary.
  //   • Logo: styled text block (no external image required).

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#f3f4f6;font-family:Arial,Helvetica,sans-serif;">

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
         style="background-color:#f3f4f6;padding:32px 16px;">
    <tr>
      <td align="center">

        <!-- Card -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
               style="max-width:560px;background-color:#ffffff;border-radius:12px;
                      border:1px solid #e5e7eb;overflow:hidden;">

          <!-- Header / logo -->
          <tr>
            <td style="background-color:#1e3a5f;padding:28px 36px;">
              <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;
                         letter-spacing:-0.3px;">
                FloweyPay
              </p>
              <p style="margin:4px 0 0;font-size:12px;color:#93c5fd;
                         letter-spacing:0.3px;">
                BTC Payment Links para negocios
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 36px 28px;">

              <p style="margin:0 0 16px;font-size:16px;color:#111827;line-height:1.6;">
                Hola,
              </p>

              <p style="margin:0 0 16px;font-size:15px;color:#374151;line-height:1.7;">
                Gracias por solicitar acceso a la beta de
                <strong>FloweyPay</strong>.
                Con FloweyPay puedes crear y gestionar links de pago en Bitcoin
                para tu negocio de forma sencilla — sin intermediarios.
              </p>

              <p style="margin:0 0 28px;font-size:15px;color:#374151;line-height:1.7;">
                Solo falta un paso: confirma tu correo electrónico para activar
                tu acceso.
              </p>

              <!-- CTA button -->
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="border-radius:8px;background-color:#2563eb;">
                    <a href="${verificationUrl}"
                       target="_blank"
                       style="display:inline-block;padding:14px 32px;
                              font-size:15px;font-weight:700;color:#ffffff;
                              text-decoration:none;border-radius:8px;
                              letter-spacing:0.1px;">
                      Confirmar mi correo
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Fallback link -->
              <p style="margin:24px 0 0;font-size:12px;color:#6b7280;line-height:1.6;">
                Si el botón no funciona, copia y pega este enlace en tu navegador:
              </p>
              <p style="margin:4px 0 0;font-size:12px;line-height:1.6;word-break:break-all;">
                <a href="${verificationUrl}" style="color:#2563eb;">${verificationUrl}</a>
              </p>

              <!-- Expiry notice -->
              <p style="margin:20px 0 0;font-size:13px;color:#6b7280;line-height:1.6;
                         border-top:1px solid #f3f4f6;padding-top:20px;">
                Este enlace es válido por <strong>24 horas</strong>.
                Si no solicitaste acceso a FloweyPay, puedes ignorar este
                mensaje con total seguridad.
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#f9fafb;padding:20px 36px;
                        border-top:1px solid #e5e7eb;">
              <p style="margin:0;font-size:12px;color:#9ca3af;line-height:1.6;">
                El equipo de FloweyPay ·
                <a href="mailto:hola@floweypay.com"
                   style="color:#6b7280;text-decoration:none;">
                  hola@floweypay.com
                </a>
              </p>
            </td>
          </tr>

        </table>
        <!-- /Card -->

      </td>
    </tr>
  </table>
  <!-- /Outer wrapper -->

</body>
</html>`;

  return { subject, text, html };
}
