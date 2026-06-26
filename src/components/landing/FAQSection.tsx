"use client";

import { useState } from "react";

type Faq = {
  question: string;
  answer: string;
};

const faqs: Faq[] = [
  {
    question: "¿Necesito ejecutar un nodo Bitcoin?",
    answer:
      "No. FloweyPay se encarga de monitorear la blockchain por ti para detectar pagos y confirmaciones.",
  },
  {
    question: "¿FloweyPay recibe o custodia mis bitcoins?",
    answer:
      "No. Los pagos se envían directamente a la dirección Bitcoin configurada para el cobro. FloweyPay únicamente monitorea el estado del pago y centraliza su gestión.",
  },
  {
    question: "¿Qué wallets son compatibles?",
    answer:
      "Cualquier wallet Bitcoin on-chain capaz de escanear códigos QR o abrir enlaces de pago Bitcoin.",
  },
  {
    question: "¿Cómo sabré que un pago fue recibido?",
    answer:
      "FloweyPay detecta el pago cuando aparece en mempool y vuelve a notificarte cuando obtiene la confirmación on-chain.",
  },
  {
    question: "¿Quién puede solicitar acceso a la beta?",
    answer:
      "Actualmente estamos incorporando progresivamente negocios digitales, comercios y equipos que reciben pagos en Bitcoin.",
  },
  {
    question: "¿La beta tiene algún costo?",
    answer:
      "No. Durante esta etapa el acceso es gratuito mientras validamos el producto junto a nuestros primeros usuarios.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section id="faq" className="scroll-mt-24 bg-flowey-surface py-16 md:py-20">
      <div className="container">
        <div className="mb-10 space-y-4">
          <p className="kicker">Preguntas frecuentes</p>
          <h2 className="section-title">
            Resolvemos las dudas más comunes antes de comenzar.
          </h2>
          <p className="section-lead max-w-3xl">
            Conoce cómo funciona FloweyPay y qué puedes esperar durante la beta.
          </p>
        </div>

        <div className="w-full space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={faq.question}
                className={[
                  "card !p-0 overflow-hidden",
                  isOpen
                    ? "border-l-4 border-l-flowey-primary bg-flowey-primary/[0.04]"
                    : "",
                ].join(" ")}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left md:px-7"
                  >
                    <span className="text-[18px] font-semibold tracking-tight md:text-[20px]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={[
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xl font-medium transition-colors",
                        isOpen
                          ? "bg-flowey-primary text-white"
                          : "bg-flowey-bg text-flowey-muted",
                      ].join(" ")}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={[
                    "grid transition-all duration-300 ease-in-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  ].join(" ")}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-4 text-[16px] text-flowey-muted md:px-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
