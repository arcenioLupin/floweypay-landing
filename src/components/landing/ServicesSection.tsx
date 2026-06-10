export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 py-16 md:py-20">
      <div className="container">
        <div className="mb-8 space-y-4">
          <p className="kicker">Servicios</p>
          <h2 className="section-title">Qué puede hacer FloweyPay por tu negocio.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="card group">
            <div className="card-media mb-6">
              <div
                className="absolute inset-0 transition-transform duration-200 group-hover:scale-[1.03]"
                style={{
                  background:
                    "radial-gradient(300px 160px at 20% 20%, rgba(37,99,235,.22), transparent 60%), radial-gradient(260px 140px at 80% 30%, rgba(14,165,233,.18), transparent 60%)",
                }}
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
            <div className="card-media mb-6">
              <div
                className="absolute inset-0 transition-transform duration-200 group-hover:scale-[1.03]"
                style={{
                  background:
                    "radial-gradient(300px 160px at 20% 25%, rgba(14,165,233,.22), transparent 60%), radial-gradient(260px 140px at 75% 30%, rgba(37,99,235,.14), transparent 60%)",
                }}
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
            <div className="card-media mb-6">
              <div
                className="absolute inset-0 transition-transform duration-200 group-hover:scale-[1.03]"
                style={{
                  background:
                    "radial-gradient(300px 160px at 25% 25%, rgba(34,197,94,.18), transparent 60%), radial-gradient(260px 140px at 75% 30%, rgba(14,165,233,.16), transparent 60%)",
                }}
              />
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
