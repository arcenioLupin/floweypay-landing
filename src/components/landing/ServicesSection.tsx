import Image from "next/image";
export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 py-16 md:py-16">
      <div className="container">
        <div className="mb-10 space-y-4">
          <p className="kicker">Servicios</p>
          <h2 className="section-title">Qué puede hacer FloweyPay por tu negocio.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="card group">
          <div className="card-media relative mb-6 overflow-hidden rounded-2xl border border-flowey-border bg-white">
            <Image
              src="/screenshots/payment-link-demo.png"
              alt="FloweyPay BTC payment link with QR"
              fill
              className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
            <h3 className="card-title">BTC Payment Links</h3>
            <p className="card-text mt-2">
              Genera enlaces de pago Bitcoin con monto fijo, QR, dirección única y seguimiento automático del estado del pago.
            </p>
            <span className="mt-5 inline-block text-sm font-semibold text-flowey-success">
              Producto principal
            </span>
          </div>

          <div className="card group">
          <div className="card-media relative mb-6 overflow-hidden rounded-2xl border border-flowey-border bg-white">
            <Image
              src="/screenshots/dashboard-overview-demo.png"
              alt="FloweyPay payments dashboard"
              fill
              className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
            <h3 className="card-title">Dashboard y notificaciones</h3>
            <p className="card-text mt-2">
              Visualiza tus pagos, estados, confirmaciones y recibe correos automáticos cuando un cobro sea detectado o confirmado.
            </p>
            <span className="mt-5 inline-block text-sm font-semibold text-flowey-secondary">
              Operación de cobros
            </span>
          </div>

          <div className="card group">
          <div className="card-media relative mb-6 h-auto overflow-hidden rounded-2xl border border-flowey-border bg-gradient-to-br from-flowey-bg via-white to-flowey-bg p-5 md:h-56">
            <div className="flex h-full flex-col justify-center gap-3 transition-transform duration-300 group-hover:scale-[1.03]">
              <div className="rounded-xl border border-flowey-border bg-white p-3 shadow-sm">
                <p className="text-xs font-semibold text-flowey-primary">Landing</p>
                <p className="mt-1 text-sm text-flowey-muted">Captura y verifica leads</p>
              </div>

              <div className="mx-auto h-6 w-px bg-flowey-border" />

              <div className="rounded-xl border border-flowey-border bg-white p-3 shadow-sm">
                <p className="text-xs font-semibold text-flowey-secondary">Email + OTP</p>
                <p className="mt-1 text-sm text-flowey-muted">Activa acceso automático</p>
              </div>

              <div className="mx-auto h-6 w-px bg-flowey-border" />

              <div className="rounded-xl border border-flowey-border bg-white p-3 shadow-sm">
                <p className="text-xs font-semibold text-flowey-success">Dashboard</p>
                <p className="mt-1 text-sm text-flowey-muted">Usuario listo para operar</p>
              </div>
            </div>
          </div>
            <h3 className="card-title">Integraciones y automatización</h3>
            <p className="card-text mt-2">
              Conecta FloweyPay con procesos internos, reportes, conciliación o sistemas existentes cuando tu operación lo requiera.
            </p>
            <span className="mt-5 inline-block text-sm font-semibold text-flowey-secondary">
              Servicios complementarios
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
