"use client";

import { useState } from "react";
import { submitLead, type LeadInput } from "@/app/actions/submitLead";

const BUSINESS_TYPES = [
  "Negocio digital",
  "Servicios profesionales",
  "Comercio que acepta Bitcoin",
  "Pagos internacionales",
  "Otro",
] as const;

const INITIAL_STATE: LeadInput = {
  name: "",
  email: "",
  companyName: "",
  businessType: "",
  alreadyAcceptsBtc: false,
  message: "",
};

type Status = "idle" | "loading" | "success" | "error";

export default function BetaLeadForm() {
  const [form, setForm] = useState<LeadInput>(INITIAL_STATE);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState<string>("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      // not used, but kept for safety
      setForm((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else if (name === "alreadyAcceptsBtc") {
      setForm((prev) => ({ ...prev, alreadyAcceptsBtc: value === "true" }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    const result = await submitLead({
      name: form.name,
      email: form.email,
      companyName: form.companyName || undefined,
      businessType: form.businessType || undefined,
      alreadyAcceptsBtc: form.alreadyAcceptsBtc,
      message: form.message || undefined,
    });

    if (result.success) {
      setStatus("success");
      setFeedback(
        "Gracias. Hemos recibido tu solicitud y te contactaremos pronto."
      );
      setForm(INITIAL_STATE);
    } else {
      setStatus("error");
      setFeedback(result.error);
    }
  }

  const isLoading = status === "loading";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Name */}
      <div className="space-y-1">
        <label
          htmlFor="beta-name"
          className="block text-sm font-medium"
          style={{ color: "var(--flowey-text)" }}
        >
          Nombre completo <span aria-hidden="true" style={{ color: "var(--flowey-error)" }}>*</span>
        </label>
        <input
          id="beta-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full rounded-xl border px-4 py-2.5 text-[16px] outline-none transition focus:ring-2 disabled:opacity-60"
          style={{
            borderColor: "var(--flowey-border)",
            background: "var(--flowey-bg)",
            color: "var(--flowey-text)",
          }}
          onFocus={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-primary)")
          }
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-border)")
          }
        />
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label
          htmlFor="beta-email"
          className="block text-sm font-medium"
          style={{ color: "var(--flowey-text)" }}
        >
          Correo electrónico <span aria-hidden="true" style={{ color: "var(--flowey-error)" }}>*</span>
        </label>
        <input
          id="beta-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full rounded-xl border px-4 py-2.5 text-[16px] outline-none transition focus:ring-2 disabled:opacity-60"
          style={{
            borderColor: "var(--flowey-border)",
            background: "var(--flowey-bg)",
            color: "var(--flowey-text)",
          }}
          onFocus={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-primary)")
          }
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-border)")
          }
        />
      </div>

      {/* Company name */}
      <div className="space-y-1">
        <label
          htmlFor="beta-companyName"
          className="block text-sm font-medium"
          style={{ color: "var(--flowey-text)" }}
        >
          Empresa o negocio
        </label>
        <input
          id="beta-companyName"
          name="companyName"
          type="text"
          autoComplete="organization"
          value={form.companyName ?? ""}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full rounded-xl border px-4 py-2.5 text-[16px] outline-none transition focus:ring-2 disabled:opacity-60"
          style={{
            borderColor: "var(--flowey-border)",
            background: "var(--flowey-bg)",
            color: "var(--flowey-text)",
          }}
          onFocus={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-primary)")
          }
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-border)")
          }
        />
      </div>

      {/* Business type */}
      <div className="space-y-1">
        <label
          htmlFor="beta-businessType"
          className="block text-sm font-medium"
          style={{ color: "var(--flowey-text)" }}
        >
          Tipo de negocio
        </label>
        <select
          id="beta-businessType"
          name="businessType"
          value={form.businessType ?? ""}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full rounded-xl border px-4 py-2.5 text-[16px] outline-none transition focus:ring-2 disabled:opacity-60"
          style={{
            borderColor: "var(--flowey-border)",
            background: "var(--flowey-bg)",
            color:
              form.businessType
                ? "var(--flowey-text)"
                : "var(--flowey-muted)",
          }}
          onFocus={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-primary)")
          }
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-border)")
          }
        >
          <option value="" disabled>
            Selecciona una opción
          </option>
          {BUSINESS_TYPES.map((bt) => (
            <option key={bt} value={bt}>
              {bt}
            </option>
          ))}
        </select>
      </div>

      {/* Already accepts BTC */}
      <div className="space-y-1">
        <label
          htmlFor="beta-alreadyAcceptsBtc"
          className="block text-sm font-medium"
          style={{ color: "var(--flowey-text)" }}
        >
          ¿Ya aceptas pagos en Bitcoin?
        </label>
        <select
          id="beta-alreadyAcceptsBtc"
          name="alreadyAcceptsBtc"
          value={form.alreadyAcceptsBtc ? "true" : "false"}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full rounded-xl border px-4 py-2.5 text-[16px] outline-none transition focus:ring-2 disabled:opacity-60"
          style={{
            borderColor: "var(--flowey-border)",
            background: "var(--flowey-bg)",
            color: "var(--flowey-text)",
          }}
          onFocus={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-primary)")
          }
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-border)")
          }
        >
          <option value="false">No</option>
          <option value="true">Sí</option>
        </select>
      </div>

      {/* Message */}
      <div className="space-y-1">
        <label
          htmlFor="beta-message"
          className="block text-sm font-medium"
          style={{ color: "var(--flowey-text)" }}
        >
          Mensaje
        </label>
        <textarea
          id="beta-message"
          name="message"
          rows={4}
          maxLength={500}
          placeholder="Cuéntanos brevemente cómo cobras hoy y qué te gustaría mejorar."
          value={form.message ?? ""}
          onChange={handleChange}
          disabled={isLoading}
          className="w-full resize-none rounded-xl border px-4 py-2.5 text-[16px] outline-none transition focus:ring-2 disabled:opacity-60"
          style={{
            borderColor: "var(--flowey-border)",
            background: "var(--flowey-bg)",
            color: "var(--flowey-text)",
          }}
          onFocus={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-primary)")
          }
          onBlur={(e) =>
            (e.currentTarget.style.borderColor = "var(--flowey-border)")
          }
        />
        <p
          className="text-right text-xs"
          style={{ color: "var(--flowey-muted)" }}
        >
          {(form.message ?? "").length}/500
        </p>
      </div>

      {/* Feedback messages */}
      {status === "success" && (
        <p
          role="alert"
          className="rounded-xl px-4 py-3 text-sm font-medium"
          style={{
            background: "color-mix(in srgb, var(--flowey-success) 10%, transparent)",
            color: "var(--flowey-success)",
            border: "1px solid color-mix(in srgb, var(--flowey-success) 30%, transparent)",
          }}
        >
          {feedback}
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="rounded-xl px-4 py-3 text-sm font-medium"
          style={{
            background: "color-mix(in srgb, var(--flowey-error) 10%, transparent)",
            color: "var(--flowey-error)",
            border: "1px solid color-mix(in srgb, var(--flowey-error) 30%, transparent)",
          }}
        >
          {feedback}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              aria-hidden="true"
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z"
              />
            </svg>
            Enviando…
          </span>
        ) : (
          "Solicitar acceso"
        )}
      </button>
    </form>
  );
}
