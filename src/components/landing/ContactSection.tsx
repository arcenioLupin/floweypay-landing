import BetaLeadForm from "@/components/landing/BetaLeadForm";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-16">
      <div className="container grid gap-8 md:grid-cols-[1.2fr,1fr] md:items-start">
        <div className="space-y-4">
          <p className="kicker">Acceso beta</p>
          <h2 className="section-title">¿Quieres probar FloweyPay con tu negocio?</h2>
            <p className="section-lead max-w-xl">
              Estamos abriendo acceso progresivo para negocios digitales y equipos que
              quieren recibir pagos en Bitcoin con links de pago, monitoreo automático y
              notificaciones.
            </p>

          <div className="space-y-2">
            <p className="flex items-center gap-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 text-flowey-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 6h16v12H4z" />
                <path d="M4 7l8 6 8-6" />
              </svg>

              <a
                href="mailto:hola@floweypay.com"
                className="text-flowey-primary underline-offset-2 hover:underline"
              >
                hola@floweypay.com
              </a>
            </p>

            <p className="text-flowey-muted">
              Después de verificar tu correo recibirás el acceso para iniciar sesión con OTP.
            </p>
          </div>
        </div>

        <div className="card md:p-8">
          <h3 className="card-title">Solicitar acceso beta</h3>
            <p className="mt-1 text-[15px]" style={{ color: "var(--flowey-muted)" }}>
              Completa el formulario, verifica tu correo y recibe el enlace para ingresar a
              FloweyPay.
            </p>
          <div className="mt-5">
            <BetaLeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
