import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FloweyPay | BTC Payment Links para negocios",
  description:
    "Crea links de pago en Bitcoin, monitorea cobros on-chain y recibe notificaciones automáticas con FloweyPay.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-slate-950 text-slate-50 antialiased scroll-smooth">
        {children}
      </body>
    </html>
  );
}
