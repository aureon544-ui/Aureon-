"use client";

import { FormEvent, useState } from "react";
import { budgets, projectTypes } from "@/lib/site";

type FormStatus = {
  kind: "idle" | "sending" | "success" | "error" | "unconfigured";
  message?: string;
};

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus({ kind: "sending" });

    const formData = new FormData(form);
    const payload = {
      ...Object.fromEntries(formData.entries()),
      acceptDepositClause: formData.get("acceptDepositClause") === "on",
    };
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string };

      if (response.status === 503) {
        setStatus({ kind: "unconfigured", message: result.message });
        return;
      }

      if (!response.ok) {
        setStatus({
          kind: "error",
          message: result.message || "No pudimos enviar el formulario. Inténtalo de nuevo.",
        });
        return;
      }

      form.reset();
      setStatus({
        kind: "success",
        message: result.message || "Recibimos tu solicitud. Te responderemos pronto al correo que indicaste.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "No hay conexión con el servicio. Revisa tu red e inténtalo de nuevo.",
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label>Nombre completo<input required minLength={2} maxLength={100} name="name" autoComplete="name" /></label>
        <label>Correo de trabajo<input required type="email" maxLength={254} name="email" autoComplete="email" /></label>
        <label>Empresa <span>(opcional)</span><input maxLength={120} name="company" autoComplete="organization" /></label>
        <label>Tipo de proyecto<select required defaultValue="" name="projectType"><option value="" disabled>Selecciona una opción</option>{projectTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
        <label>Presupuesto orientativo <span>(opcional)</span><select name="budget" defaultValue=""><option value="">Prefiero conversarlo</option>{budgets.map((budget) => <option key={budget}>{budget}</option>)}</select></label>
        <label>Plazo ideal<input required minLength={2} maxLength={80} name="timeline" placeholder="Ej. Dentro de 3 meses" /></label>
      </div>
      <label>Cuéntanos el contexto<textarea required minLength={30} maxLength={3000} name="description" rows={6} placeholder="Qué necesitan resolver, quién lo usará y qué ya existe hoy." /></label>
      <div className="form-clause">
        <p className="form-clause__title">Cláusula de inicio</p>
        <p className="form-clause__copy">
          Al aceptar la propuesta, se requiere el <strong>20% del precio elegido</strong> para comenzar el proyecto.
        </p>
        <label className="form-checkbox">
          <input required type="checkbox" name="acceptDepositClause" />
          <span>Acepto que se requiere el 20% del precio elegido para comenzar el proyecto.</span>
        </label>
      </div>
      <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p className="form-notice">Al enviar, tu solicitud se remitirá directamente al equipo de AUREON para darte seguimiento por correo.</p>
      <button className="button" type="submit" disabled={status.kind === "sending"}>{status.kind === "sending" ? "Enviando solicitud…" : "Enviar solicitud"} <span aria-hidden="true">↗</span></button>
      {status.kind !== "idle" && <p className={`form-status form-status--${status.kind}`} role="status" aria-live="polite">{status.message || "Enviando tu solicitud…"}</p>}
    </form>
  );
}
