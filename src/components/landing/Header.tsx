"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type NavItem = { id: string; label: string };

export default function Header() {
  const navItems: NavItem[] = useMemo(
    () => [
      { id: "hero", label: "Inicio" },
      { id: "services", label: "Producto" },
      { id: "about", label: "Para quién es" },
      { id: "process", label: "Cómo funciona" },
      { id: "contact", label: "Acceso beta" },
    ],
    []
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = navItems
      .map((n) => document.getElementById(n.id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0)
          )[0];

        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: [0.01, 0.1, 0.2, 0.35, 0.5],
      }
    );

    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [navItems]);

  const linkClass = (id: string) =>
    [
      "transition",
      activeSection === id
        ? "text-flowey-primary"
        : "text-flowey-muted hover:text-flowey-primary",
    ].join(" ");

  return (
    <header
      className={[
        "sticky top-0 z-30 w-full border-b border-flowey-border bg-flowey-surface/80 backdrop-blur",
        isScrolled ? "shadow-sm" : "",
      ].join(" ")}
    >
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3">
          <Image
            src="/brand/logo-floweypay-icon-512.png"
            alt="FloweyPay logo"
            width={40}
            height={40}
            className="rounded-xl"
            priority
          />
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold sm:text-lg">
              <span className="text-flowey-primary">Flowey</span>
              <span className="text-flowey-text">Pay</span>
            </span>
            <span className="text-xs text-flowey-muted sm:text-sm">
              BTC Payment Links para negocios
            </span>
          </div>
        </a>

        {/* Nav desktop */}
        <nav className="hidden items-center gap-6 text-sm lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={linkClass(item.id)}>
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden lg:inline-flex btn-primary px-4 py-2 text-sm"
          >
            Solicitar acceso
          </a>

          <a
            href="#contact"
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-flowey-border bg-flowey-surface px-3 py-2 text-sm font-semibold text-flowey-text transition hover:bg-flowey-bg"
          >
            Solicitar acceso
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-flowey-border bg-flowey-surface p-2 transition hover:bg-flowey-bg"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menú"
          >
            <span className="block h-4 w-5 relative">
              <span className="absolute left-0 top-0 h-[2px] w-full bg-flowey-text" />
              <span className="absolute left-0 top-[6px] h-[2px] w-full bg-flowey-text" />
              <span className="absolute left-0 top-[12px] h-[2px] w-full bg-flowey-text" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden">
          <button
            className="fixed inset-0 z-40 bg-black/20"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
          />
          <div className="fixed right-4 top-4 z-50 w-[min(92vw,360px)] rounded-2xl border border-flowey-border bg-flowey-surface p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Menú</p>
              <button
                type="button"
                className="rounded-xl border border-flowey-border bg-flowey-surface px-3 py-1.5 text-xs font-semibold text-flowey-text hover:bg-flowey-bg"
                onClick={() => setMenuOpen(false)}
              >
                Cerrar
              </button>
            </div>

            <div className="mt-3 grid gap-2 text-sm">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={[
                    "rounded-xl px-3 py-2 transition",
                    activeSection === item.id
                      ? "bg-flowey-bg text-flowey-primary"
                      : "text-flowey-text hover:bg-flowey-bg",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="mt-4">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-xl bg-flowey-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
              >
                Solicitar acceso
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
