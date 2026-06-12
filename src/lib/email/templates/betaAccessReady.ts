type BetaAccessReadyTemplateParams = {
  name: string;
  appUrl: string;
};

export function betaAccessReadyTemplate({
  name,
  appUrl,
}: BetaAccessReadyTemplateParams) {
  return `
    <div style="font-family: Arial, sans-serif; background:#f6f8fb; padding:32px;">
      <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:16px; padding:32px;">
        <h1 style="color:#111827; margin-bottom:16px;">
          Tu acceso a FloweyPay está listo 🚀
        </h1>

        <p style="color:#374151; font-size:16px;">
          Hola ${name},
        </p>

        <p style="color:#374151; font-size:16px;">
          Gracias por confirmar tu correo. Ya puedes ingresar a FloweyPay y comenzar a explorar el flujo de cobros con links de pago en Bitcoin.
        </p>

        <div style="text-align:center; margin:32px 0;">
          <a href="${appUrl}"
             style="background:#111827; color:#ffffff; text-decoration:none; padding:14px 24px; border-radius:10px; font-weight:bold;">
            Ingresar a FloweyPay
          </a>
        </div>

        <p style="color:#6b7280; font-size:14px;">
          Si el botón no funciona, copia y pega este enlace en tu navegador:
        </p>

        <p style="color:#2563eb; font-size:14px; word-break:break-all;">
          ${appUrl}
        </p>

        <hr style="border:none; border-top:1px solid #e5e7eb; margin:32px 0;" />

        <p style="color:#9ca3af; font-size:12px;">
          FloweyPay · Links de pago en Bitcoin para negocios modernos.
        </p>
      </div>
    </div>
  `;
}