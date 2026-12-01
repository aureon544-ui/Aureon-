import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { ProductVisual } from "@/components/sections/visuals";

export const metadata: Metadata = { title: "Proyectos demostrativos", description: "Exploraciones conceptuales de AUREON para mostrar criterio de producto, e-commerce y plataformas." };

const projects = [
  { tag: "CONCEPT PROJECT / COMERCIO", title: "Objetos con una historia que merece verse.", problem: "Una colección de piezas cuidadas no debería presentarse como un catálogo intercambiable.", scope: "Dirección de arte, recorrido de catálogo, producto y sistema de compra.", variant: "commerce" as const },
  { tag: "CONCEPT PROJECT / PLATAFORMA", title: "Visibilidad para una operación que hoy vive fragmentada.", problem: "La información importante llega tarde cuando cada persona la busca en una herramienta distinta.", scope: "Arquitectura de panel, prioridades de información y flujos de seguimiento.", variant: "platform" as const },
  { tag: "CONCEPT PROJECT / SISTEMAS", title: "Un flujo que conecta sin pedir más atención.", problem: "Pasar datos de una tarea a otra no debería depender de recordar el siguiente paso.", scope: "Mapeo de proceso, puntos de integración e interfaz de control.", variant: "systems" as const },
];

export default function ProjectsPage() {
  return <><PageHero eyebrow="Proyectos / AUREON" title={<>El criterio se puede<br />ver antes de contratarlo.</>}><p>Estos son proyectos demostrativos creados por AUREON. No representan clientes, métricas ni resultados comerciales reales.</p></PageHero><section className="project-list shell">{projects.map((project, index) => <article className={`project-row project-row--${index + 1}`} key={project.title}><ProductVisual variant={project.variant} /><div><span className="concept-label">{project.tag}</span><h2>{project.title}</h2><div className="project-row__details"><p><b>Reto</b>{project.problem}</p><p><b>Alcance</b>{project.scope}</p></div><Link className="text-link" href="/contacto">Conversar un proyecto parecido <ArrowUpRight size={16} /></Link></div></article>)}</section><section className="project-note"><div className="shell"><p className="eyebrow">Portafolio en construcción</p><h2>Los casos de clientes solo se publicarán con autorización y el contexto necesario.</h2></div></section></>;
}
