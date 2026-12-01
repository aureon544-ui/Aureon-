import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ProductVisual } from "@/components/sections/visuals";

export const metadata: Metadata = { title: "Soluciones por contexto", description: "Soluciones digitales diseñadas según cómo vende, explica y opera cada negocio." };

const contexts = [
  { type: "Servicios profesionales", title: "Explicar una decisión compleja sin volverla distante.", copy: "Cuando lo que vendes se basa en experiencia, confianza o criterio, un buen sitio organiza las preguntas correctas antes de la primera llamada.", items: ["Oferta y diferenciadores comprensibles", "Contenido diseñado para conversaciones comerciales", "Puntos de contacto que no interrumpen la confianza"] },
  { type: "Comercio y marcas", title: "Dar al producto el espacio y la información que necesita.", copy: "Cada producto necesita una mezcla distinta de contexto, evidencia y ritmo de compra. La tienda debe reflejarla, no ocultarla detrás de patrones genéricos.", items: ["Jerarquía de catálogo y colección", "Fichas de producto que resuelven dudas", "Recorridos de compra con menor fricción"] },
  { type: "Operaciones digitales", title: "Conectar un proceso antes de añadir otra herramienta.", copy: "Las plataformas y automatizaciones se vuelven valiosas cuando respetan cómo las personas trabajan hoy y aclaran qué cambiará mañana.", items: ["Flujos, roles y excepciones identificadas", "Interfaces útiles para decidir y actuar", "Integraciones revisadas desde su viabilidad"] },
];

export default function SolutionsPage() {
  return <><PageHero eyebrow="Soluciones / AUREON" title={<>No hay una respuesta digital<br />sin un contexto de negocio.</>}><p>Antes de hablar de pantallas o tecnología, entendemos la relación entre tu oferta, tus clientes y la forma en la que el trabajo sucede.</p></PageHero><section className="context-list shell">{contexts.map((context, index) => <article className="context" key={context.type}><div className="context__copy"><p className="eyebrow">0{index + 1} / {context.type}</p><h2>{context.title}</h2><p>{context.copy}</p><ul>{context.items.map((item) => <li key={item}>{item}</li>)}</ul><Link className="text-link" href="/contacto">Explorar este contexto <ArrowUpRight size={16} /></Link></div><ProductVisual variant={index === 0 ? "platform" : index === 1 ? "commerce" : "systems"} /></article>)}</section><section className="closing closing--small"><div className="shell closing__inside"><p className="eyebrow">EL SIGUIENTE PASO</p><h2>Cuéntanos lo que hoy<br />necesita funcionar mejor.</h2><Link className="button" href="/contacto">Iniciar conversación <ArrowUpRight size={16} /></Link></div></section></>;
}
