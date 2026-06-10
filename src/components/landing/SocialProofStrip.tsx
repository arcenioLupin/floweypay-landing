export default function SocialProofStrip() {
  return (
    <section className="border-y border-flowey-border bg-flowey-surface">
      <div className="container flex flex-col gap-4 py-7 md:flex-row md:items-center md:justify-between">
        <p className="text-sm font-semibold uppercase tracking-wide text-flowey-muted">
          Pensado para negocios digitales, equipos que reciben pagos internacionales y comercios que ya aceptan Bitcoin.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="badge">Negocios digitales</span>
          <span className="badge">Pagos internacionales</span>
          <span className="badge">Comercios BTC</span>
          <span className="badge">Servicios online</span>
        </div>
      </div>
    </section>
  );
}
