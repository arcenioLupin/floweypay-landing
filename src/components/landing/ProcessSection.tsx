export default function ProcessSection() {
  const steps = [
    {
      n: "01",
      title: "Solicita acceso",
      desc: "Activamos tu cuenta merchant para usar FloweyPay en beta.",
    },
    {
      n: "02",
      title: "Crea un link de pago",
      desc: "Define el monto, genera una página de pago con QR y compártela con tu cliente.",
    },
    {
      n: "03",
      title: "Tu cliente paga con su wallet",
      desc: "El cliente escanea el QR o abre el link en su wallet Bitcoin compatible.",
    },
    {
      n: "04",
      title: "FloweyPay confirma el cobro",
      desc: "Detectamos el pago en mempool, esperamos confirmación on-chain y te notificamos por correo.",
    },
  ];

  return (
    <section id="process" className="scroll-mt-24 bg-flowey-surface py-16 md:py-16">
      <div className="container">
        <div className="mb-12 space-y-5">
          <p className="kicker">Cómo funciona</p>
          <h2 className="section-title">
            De link de pago a confirmación on-chain en pocos pasos.
          </h2>
          <p className="section-lead max-w-3xl">
            FloweyPay simplifica la operación de cobros Bitcoin para que tu equipo no tenga que monitorear direcciones manualmente.
          </p>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute left-6 right-6 top-6 hidden h-px bg-flowey-border md:block" />
          <div className="pointer-events-none absolute left-[14px] top-2 bottom-2 w-px bg-flowey-border md:hidden" />

          <ol className="grid gap-6 md:grid-cols-4">
            {steps.map((step) => (
              <li
                key={step.n}
                className={["card relative pt-5 md:pt-10 !pl-12 md:!pl-7"].join(" ")}
              >
                <span
                  className={[
                    "absolute rounded-full",
                    "left-[8px] top-6 h-3 w-3",
                    "md:left-6 md:top-5 md:h-3 md:w-3",
                    "bg-flowey-primary ring-4 ring-flowey-surface",
                  ].join(" ")}
                />

                <p className="text-sm font-semibold text-flowey-primary">{step.n}</p>
                <p className="mt-2 text-[20px] font-semibold tracking-tight md:mt-3 md:text-[22px]">
                  {step.title}
                </p>
                <p className="mt-2 text-[16px] text-flowey-muted">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
