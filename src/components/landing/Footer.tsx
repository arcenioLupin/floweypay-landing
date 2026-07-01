export default function Footer() {
  return (
    <footer className="border-t border-flowey-border bg-flowey-surface">
      <div className="container flex flex-col gap-2 py-10 text-sm text-flowey-muted md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} FloweyPay. Todos los derechos reservados.
        </span>
        <span>BTC Payment Links — Cobros simples, control on-chain.</span>
      </div>
    </footer>
  );
}