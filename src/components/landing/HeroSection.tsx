import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="hero" className="scroll-mt-24 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 420px at 12% 18%, rgba(37,99,235,.18), transparent 60%), radial-gradient(780px 360px at 88% 22%, rgba(14,165,233,.16), transparent 55%)",
        }}
      />

      <div className="relative container grid gap-10 py-14 md:grid-cols-2 md:items-center md:py-24">
        {/* Texto */}
        <div className="space-y-6">
          <span className="badge">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-flowey-success" />
            BTC Payment Links para negocios
          </span>

          <h1 className="font-semibold tracking-tight leading-[1.05] text-[40px] md:text-[48px] lg:text-[56px]">
            Recibe pagos en Bitcoin y gestiona{" "}
            <span className="text-flowey-primary">
              cada cobro desde un solo lugar.
            </span>
          </h1>

          <p className="section-lead max-w-xl">
            FloweyPay te permite crear links de pago en Bitcoin, compartirlos
            con tus clientes y recibir notificaciones automáticas cuando el
            pago aparece en la red y se confirma on-chain.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary">
              Solicitar acceso
            </a>
            <a href="#process" className="btn-secondary">
              Ver cómo funciona
            </a>
          </div>

          <div className="flex flex-wrap gap-3 text-flowey-muted">
            <span className="badge">Links de pago BTC</span>
            <span className="badge">Confirmación on-chain</span>
            <span className="badge">Notificaciones automáticas</span>
          </div>
        </div>

        {/* Card producto */}
        <div className="card group">
          <div className="card-media mb-6 md:h-72">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(37,99,235,.22), rgba(14,165,233,.18), rgba(34,197,94,.14))",
              }}
            />
            <div className="absolute inset-0 opacity-60 transition-transform duration-200 group-hover:scale-[1.03]" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-flowey-border bg-flowey-surface/80 p-4 backdrop-blur">
              <div className="h-3 w-32 rounded bg-flowey-bg" />
              <div className="mt-3 grid gap-2">
                <div className="h-3 w-full rounded bg-flowey-bg" />
                <div className="h-3 w-5/6 rounded bg-flowey-bg" />
                <div className="h-3 w-2/3 rounded bg-flowey-bg" />
              </div>
            </div>
          </div>

          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="kicker">Producto</p>
              <h2 className="card-title mt-1">FloweyPay BTC Payment Links</h2>
            </div>
            <span className="badge border-transparent bg-flowey-bg text-flowey-primary">
              MVP Beta
            </span>
          </div>

          <p className="card-text mt-3">
            Crea un link, compártelo con tu cliente y deja que FloweyPay
            monitoree el pago en la blockchain.
          </p>
        </div>
      </div>
    </section>
  );
}
