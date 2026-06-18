export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-16 md:py-20">
      <div className="container space-y-4">
        <p className="kicker">Para quién es</p>

        <h2 className="section-title">
          Construido para equipos que necesitan claridad en sus cobros Bitcoin.
        </h2>

        <p className="section-lead max-w-3xl">
          FloweyPay ayuda a negocios digitales, servicios online y equipos que
          ya operan con Bitcoin a generar links de pago, monitorear cobros y
          recibir alertas sin construir su propia infraestructura de seguimiento.
        </p>

        <p className="section-lead max-w-3xl text-[17px]">
          Diseñado desde experiencia real en plataformas de pagos, conciliación
          y procesamiento transaccional.
        </p>
      </div>
    </section>
  );
}