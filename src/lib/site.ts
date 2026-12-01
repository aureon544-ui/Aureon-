export const navigation = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/soluciones", label: "Soluciones" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/metodo", label: "Método" },
];

export const services = [
  {
    number: "01",
    name: "Sitios corporativos",
    detail: "Claridad para una oferta compleja y una presencia que respalda conversaciones comerciales.",
    suitable: "Firmas, despachos y equipos B2B.",
  },
  {
    number: "02",
    name: "E-commerce",
    detail: "Catálogos, producto, carrito e integraciones pensados para que comprar resulte natural.",
    suitable: "Marcas con producto y operación digital.",
  },
  {
    number: "03",
    name: "Plataformas web",
    detail: "Portales, herramientas internas y experiencias hechas alrededor de un flujo de trabajo real.",
    suitable: "Operaciones que han rebasado sus procesos manuales.",
  },
  {
    number: "04",
    name: "Diseño UI/UX",
    detail: "Arquitectura, prototipos y sistemas visuales que dan orden antes de escribir una línea.",
    suitable: "Productos nuevos o experiencias que necesitan replantearse.",
  },
  {
    number: "05",
    name: "Automatización",
    detail: "Conexiones entre formularios, CRM, pagos y tareas para reducir fricción operativa.",
    suitable: "Equipos con pasos repetitivos entre herramientas.",
  },
  {
    number: "06",
    name: "Evolución digital",
    detail: "Mejoras de rendimiento, accesibilidad y producto con una ruta de trabajo priorizada.",
    suitable: "Negocios con una plataforma que ya está en marcha.",
  },
];

export const projectTypes = [
  "Sitio corporativo",
  "E-commerce",
  "Plataforma web",
  "Diseño UI/UX",
  "Automatización e integraciones",
  "Optimización y evolución",
] as const;

export const budgets = [
  "Aún por definir",
  "Menos de $50,000 MXN",
  "$50,000 – $100,000 MXN",
  "$100,000 – $250,000 MXN",
  "Más de $250,000 MXN",
];

const DEFAULT_WHATSAPP_MESSAGE =
  "Hola AUREON, me gustaría conversar sobre un proyecto digital.";

export function getWhatsAppNumber() {
  return (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
}

export function buildWhatsAppUrl(customMessage?: string) {
  const phone = getWhatsAppNumber();
  if (!phone) return null;
  const message =
    customMessage?.trim() ||
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE?.trim() ||
    DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
