import Image from "next/image";
export default function ProductSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-16">
      <div className="absolute inset-0 bg-[#0B1220]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(900px 420px at 15% 30%, rgba(37,99,235,.35), transparent 60%), radial-gradient(780px 360px at 85% 25%, rgba(14,165,233,.28), transparent 55%), radial-gradient(720px 360px at 70% 80%, rgba(34,197,94,.18), transparent 60%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25" />

      <div className="relative container grid gap-10 md:grid-cols-2 md:items-center">
        <div className="text-white space-y-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Para equipos que ya operan con Bitcoin
          </p>

          <h2 className="font-semibold tracking-tight leading-[1.05] text-[34px] md:text-[44px] lg:text-[56px]">
            Menos seguimiento manual,
            <span className="block text-white/90">más control sobre cada pago.</span>
          </h2>

          <p className="text-[18px] md:text-[21px] leading-relaxed text-white/75 max-w-xl">
            FloweyPay centraliza la operación de tus cobros BTC: link de pago,
            QR, monitoreo en mempool, confirmación on-chain, historial y
            notificaciones.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1220] transition hover:opacity-95"
            >
              Solicitar acceso
            </a>
            <a
              href="#process"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Ver cómo funciona
            </a>
          </div>

          <ul className="mt-2 grid gap-2 text-sm text-white/75">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-flowey-success" />
              Monitoreo automático de pagos Bitcoin
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-flowey-secondary" />
              Estados claros: esperando pago, visto en mempool y confirmado
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-flowey-primary" />
              Notificaciones por correo para cada evento importante
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_30px_80px_rgba(0,0,0,.35)] backdrop-blur">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0F172A]">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              <div className="ml-3 h-3 w-40 rounded bg-white/10" />
            </div>

            <div className="relative h-[360px] bg-gradient-to-br from-white/10 via-white/5 to-transparent p-4">
              <Image
                src="/screenshots/dashboard-overview-demo.png"
                alt="FloweyPay merchant dashboard overview"
                fill
                className="object-contain p-5"
              />

              <div
                className="pointer-events-none absolute -inset-24 opacity-50"
                style={{
                  background:
                    "radial-gradient(400px 200px at 40% 30%, rgba(37,99,235,.35), transparent 60%), radial-gradient(380px 180px at 70% 65%, rgba(14,165,233,.25), transparent 60%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
