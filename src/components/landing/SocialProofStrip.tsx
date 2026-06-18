export default function SocialProofStrip() {
  return (
    <section className="border-y border-flowey-border bg-flowey-surface">
      <div className="container flex flex-col gap-4 py-7 md:flex-row md:items-center md:justify-between">
        <p className="text-sm font-semibold uppercase tracking-wide text-flowey-muted">
          Diseñado para equipos que quieren cobrar en Bitcoin sin tener que monitorear direcciones manualmente.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="badge">BTC Payment Links</span>
          <span className="badge">Mempool + Confirmaciones</span>
          <span className="badge">Emails automáticos</span>
          <span className="badge">Dashboard centralizado</span>
        </div>
      </div>
    </section>
  );
}