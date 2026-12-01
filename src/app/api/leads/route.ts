import { NextRequest, NextResponse } from "next/server";
import { leadSchema } from "@/features/leads/schema";
import { sendLeadNotification } from "@/lib/email/send-lead-notification";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function POST(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientKey = forwardedFor?.split(",")[0]?.trim() || "anonymous";
  const rate = checkRateLimit(clientKey);

  if (!rate.allowed) {
    return NextResponse.json(
      { message: "Hiciste varios intentos. Espera unos minutos antes de volver a enviar." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "No pudimos leer la solicitud." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Revisa los campos marcados e inténtalo de nuevo.", fields: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const delivery = await sendLeadNotification(parsed.data);

  if (delivery.status === "unconfigured") {
    return NextResponse.json(
      {
        message: "El envío por correo aún no tiene clave configurada en el servidor (RESEND_API_KEY). Puedes escribirnos por WhatsApp mientras tanto.",
        code: "LEADS_DESTINATION_UNCONFIGURED",
      },
      { status: 503 },
    );
  }

  if (delivery.status === "failed") {
    console.error("[leads] Failed to send notification email:", delivery.error);
    return NextResponse.json(
      { message: "No pudimos enviar la notificación en este momento. Inténtalo de nuevo o contáctanos por WhatsApp." },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Recibimos tu solicitud. Te responderemos pronto al correo que indicaste.",
    },
    { status: 200 },
  );
}
