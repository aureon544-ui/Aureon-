import { Resend } from "resend";
import type { LeadInput } from "@/features/leads/schema";

const DEFAULT_NOTIFICATION_EMAIL = "Harvey131@outlook.es";
const DEFAULT_FROM_EMAIL = "AUREON <onboarding@resend.dev>";

export type LeadEmailResult =
  | { status: "sent"; id: string }
  | { status: "unconfigured" }
  | { status: "failed"; error: string };

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildLeadEmailHtml(lead: LeadInput) {
  const company = lead.company?.trim() || "No especificada";
  const budget = lead.budget?.trim() || "Por definir";

  return `
    <div style="font-family:'Helvetica Neue',Arial,sans-serif;background:#001526;color:#f5f7fa;padding:32px;border-radius:4px;">
      <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#bfc3c9;">
        AUREON / Nueva solicitud de proyecto
      </p>
      <h1 style="margin:0 0 24px;font-family:Georgia,serif;font-weight:400;font-size:26px;color:#f5f7fa;">
        ${escapeHtml(lead.projectType)} — ${escapeHtml(lead.name)}
      </h1>
      <table style="width:100%;border-collapse:collapse;border-top:1px solid rgba(191,195,201,0.22);margin-bottom:24px;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#8e9aa6;font-size:12px;width:170px;">Nombre</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#f5f7fa;font-size:14px;">${escapeHtml(lead.name)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#8e9aa6;font-size:12px;">Correo</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#f5f7fa;font-size:14px;">
            <a href="mailto:${escapeHtml(lead.email)}" style="color:#bfc3c9;">${escapeHtml(lead.email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#8e9aa6;font-size:12px;">Empresa</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#f5f7fa;font-size:14px;">${escapeHtml(company)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#8e9aa6;font-size:12px;">Tipo de proyecto</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#f5f7fa;font-size:14px;">${escapeHtml(lead.projectType)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#8e9aa6;font-size:12px;">Presupuesto</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#f5f7fa;font-size:14px;">${escapeHtml(budget)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#8e9aa6;font-size:12px;">Plazo ideal</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#f5f7fa;font-size:14px;">${escapeHtml(lead.timeline)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#8e9aa6;font-size:12px;">Cláusula de inicio</td>
          <td style="padding:10px 0;border-bottom:1px solid rgba(191,195,201,0.14);color:#f5f7fa;font-size:14px;">Aceptada (anticipo del 20% del precio elegido para comenzar)</td>
        </tr>
      </table>
      <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#8e9aa6;">
        Contexto del proyecto
      </p>
      <p style="margin:0;padding:16px;border:1px solid rgba(191,195,201,0.2);background:#002b45;color:#f5f7fa;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(lead.description)}</p>
    </div>
  `;
}

function buildLeadEmailText(lead: LeadInput) {
  return [
    "AUREON — Nueva solicitud de proyecto",
    "",
    `Nombre: ${lead.name}`,
    `Correo: ${lead.email}`,
    `Empresa: ${lead.company?.trim() || "No especificada"}`,
    `Tipo de proyecto: ${lead.projectType}`,
    `Presupuesto: ${lead.budget?.trim() || "Por definir"}`,
    `Plazo ideal: ${lead.timeline}`,
    "Cláusula de inicio: Aceptada (anticipo del 20% del precio elegido para comenzar)",
    "",
    "Contexto del proyecto:",
    lead.description,
  ].join("\n");
}

/** Sends a project inquiry notification email via Resend. */
export async function sendLeadNotification(lead: LeadInput): Promise<LeadEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { status: "unconfigured" };
  }

  const to = process.env.LEADS_NOTIFICATION_EMAIL?.trim() || DEFAULT_NOTIFICATION_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: lead.email,
      subject: `Nueva solicitud AUREON: ${lead.projectType} (${lead.name})`,
      html: buildLeadEmailHtml(lead),
      text: buildLeadEmailText(lead),
    });

    if (error) {
      return { status: "failed", error: error.message };
    }

    return { status: "sent", id: data?.id ?? "sent" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error desconocido al enviar el correo.";
    return { status: "failed", error: message };
  }
}
