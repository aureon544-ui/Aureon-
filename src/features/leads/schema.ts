import { z } from "zod";

export const leadSchema = z.strictObject({
  name: z.string().trim().min(2, "Escribe tu nombre completo.").max(100, "El nombre es demasiado largo."),
  email: z.string().trim().email("Escribe un correo válido.").max(254),
  company: z.string().trim().max(120, "El nombre de la empresa es demasiado largo.").optional().or(z.literal("")),
  projectType: z.enum([
    "Sitio corporativo",
    "E-commerce",
    "Plataforma web",
    "Diseño UI/UX",
    "Automatización e integraciones",
    "Optimización y evolución",
  ], { error: "Selecciona el tipo de proyecto." }),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  timeline: z.string().trim().min(2, "Indica el plazo que tienes en mente.").max(80),
  description: z.string().trim().min(30, "Cuéntanos un poco más (al menos 30 caracteres).").max(3000, "La descripción es demasiado larga."),
  acceptDepositClause: z.literal(true, { error: "Debes aceptar la cláusula del 20% para enviar tu solicitud." }),
  website: z.string().max(0, "No se pudo enviar esta solicitud.").optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
