import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = { title: "Método de trabajo", description: "El proceso de AUREON conecta diagnóstico, diseño, desarrollo y evolución alrededor de decisiones claras." };

const phases = [
  ["01", "Diagnóstico", "Ordenamos la necesidad antes de escribir una solución.", "Conversación inicial, contexto del negocio, revisión de materiales y definición de la pregunta que el proyecto debe responder."],
  ["02", "Estrategia", "Elegimos el problema prioritario y cómo se medirá que el trabajo tiene sentido.", "Alcance por fases, audiencia, propuesta de valor, arquitectura inicial y criterios para decidir durante el proyecto."],
  ["03", "Experiencia", "Convertimos las decisiones en un recorrido que una persona pueda entender y usar.", "Estructura de información, flujos, wireframes, contenidos prioritarios y validación proporcional al producto."],
  ["04", "Diseño", "Construimos una interfaz con carácter que se pueda repetir sin perder precisión.", "Dirección visual, componentes, estados de interacción, diseño responsive y especificaciones para desarrollo."],
  ["05", "Desarrollo", "Llevamos la experiencia a una base tecnológica útil para la operación acordada.", "Implementación, integración de datos o servicios definidos, pruebas y preparación de ambiente de lanzamiento."],
  ["06", "Lanzamiento y mejora", "Publicar no termina el proyecto: abre la etapa de aprendizaje responsable.", "Revisión de salida, documentación, transferencia y una lista de mejoras basada en necesidades reales."],
];

export default function MethodPage() {
  return <><PageHero eyebrow="Método / AUREON" title={<>Cada fase existe para<br />reducir una incertidumbre.</>}><p>La metodología no es una ceremonia. Es una forma de cuidar que las decisiones de negocio, diseño y tecnología lleguen al mismo resultado.</p><Link className="button" href="/contacto">Ver si es el momento <ArrowUpRight size={16} /></Link></PageHero><section className="method-rail shell">{phases.map(([number, title, statement, copy]) => <article key={number}><div><span>{number}</span><i /></div><div><p className="eyebrow">Fase {number}</p><h2>{title}</h2><h3>{statement}</h3></div><p>{copy}</p></article>)}</section><section className="method-principles"><div className="shell"><p className="eyebrow">Principios de colaboración</p><div className="method-principles__grid"><p>El alcance se hace visible antes de convertirlo en promesa.</p><p>Las revisiones buscan tomar decisiones, no acumular opiniones.</p><p>La tecnología se explica en función de lo que habilita.</p><p>Lo que no sabemos se investiga o se deja fuera del compromiso.</p></div></div></section></>;
}
