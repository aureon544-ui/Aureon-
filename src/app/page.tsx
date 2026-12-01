import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import { AnimatedText } from "@/components/motion/typography";
import { EmblemVisual, ProductVisual } from "@/components/sections/visuals";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Presencia digital con criterio" };

const principles = ["Estrategia antes de interfaz", "Decisiones documentadas", "Tecnología al servicio del negocio", "Evolución después del lanzamiento"];
const steps = [
  ["01", "Entender", "Escuchamos el negocio, sus usuarios, su operación y el punto exacto donde se pierde claridad."],
  ["02", "Enfocar", "Definimos prioridad, alcance y la arquitectura que hará útil cada decisión posterior."],
  ["03", "Construir", "Diseño y desarrollo avanzan con puntos de revisión para mantener intención y viabilidad."],
  ["04", "Afinar", "Preparamos el lanzamiento y una ruta de mejora basada en lo que el producto necesite después."],
];

export default function HomePage() {
  return <>
    <section className="hero">
      <div className="hero__grid" />
      <div className="shell hero__inside">
        <div className="hero__content">
          <p className="eyebrow fx-tracking">AUREON / ESTUDIO DIGITAL</p>
          <h1><span className="hero-desktop-title"><AnimatedText effect="mask-rise" as="span">Una presencia digital</AnimatedText></span><span className="hero-mobile-title"><AnimatedText effect="mask-rise" as="span">Una presencia</AnimatedText><br /><AnimatedText effect="mask-rise" as="span">digital</AnimatedText></span><br /><span className="hero__accent"><AnimatedText effect="gradient-flow">a la altura de tu negocio.</AnimatedText></span></h1>
          <p className="hero__summary">Diseñamos sitios, plataformas y comercios digitales que hacen más clara una oferta y más simple su operación.</p>
          <div className="hero__actions"><Link className="button" href="/contacto">Cuéntanos qué necesitas <ArrowUpRight size={16} /></Link><Link className="text-link" href="/proyectos">Explorar proyectos <ArrowDownRight size={16} /></Link></div>
        </div>
        <EmblemVisual />
      </div>
      <div className="hero__rail"><span>ESTRATEGIA</span><i /><span>DISEÑO</span><i /><span>DESARROLLO</span><i /><span>EVOLUCIÓN</span></div>
    </section>

    <section className="proof-strip"><div className="shell proof-strip__inside"><p>Una forma de trabajar pensada para decisiones que deben durar.</p>{principles.map((item) => <span key={item}><Check size={14} /> {item}</span>)}</div></section>

    <section className="section shell" id="servicios">
      <div className="section-heading"><div><p className="eyebrow">01 / Capacidades</p><h2>Lo que construimos<br />debe tener una razón.</h2></div><p>Elegimos la herramienta, el formato y la interfaz a partir de una necesidad operativa o comercial concreta.</p></div>
      <div className="service-grid">
        {services.map((service, index) => <article className={`service-card service-card--${index + 1}`} key={service.number}><span className="service-card__number">{service.number}</span><div><h3>{service.name}</h3><p>{service.detail}</p><small>{service.suitable}</small></div><ArrowUpRight className="service-card__arrow" size={19} /></article>)}
      </div>
      <Link href="/servicios" className="text-link section-link">Ver servicios en detalle <ArrowUpRight size={16} /></Link>
    </section>

    <section className="feature-project">
      <div className="shell feature-project__grid"><div className="feature-project__intro"><p className="eyebrow">02 / Proyecto demostrativo</p><span className="concept-label">CONCEPT PROJECT</span><h2>Una tienda que deja hablar al objeto.</h2><p>Una dirección de arte editorial para una marca de piezas de colección: menos ruido de interfaz, mejores señales para recorrer, elegir y comprar.</p><Link className="text-link" href="/proyectos">Ver el enfoque <ArrowUpRight size={16} /></Link></div><ProductVisual /></div>
    </section>

    <section className="section shell approach">
      <div className="approach__visual"><ProductVisual variant="systems" /></div>
      <div className="approach__copy"><p className="eyebrow">03 / Enfoque integrado</p><h2>El diseño no se entrega al final. Dirige el sistema desde el inicio.</h2><p>Una experiencia sólida aparece cuando mensaje, interfaz, tecnología y operación responden a la misma pregunta: qué debe ser más fácil para la persona correcta.</p><ul>{["Narrativa y estructura de información", "Interfaz coherente con la marca", "Desarrollo preparado para crecer", "Puntos de integración definidos con criterio"].map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul></div>
    </section>

    <section className="solutions-band"><div className="shell"><p className="eyebrow">04 / Contextos</p><div className="solutions-band__title"><h2>Distintos negocios.<br /><em>Una intención precisa.</em></h2><p>Un sitio no resuelve lo mismo para todos. Partimos de cómo se vende, cómo se explica y cómo se opera cada negocio.</p></div><div className="solutions-list">{[["Servicios profesionales", "Hacer visible el criterio detrás de una decisión compleja."], ["Comercio y marcas", "Crear un recorrido que dé contexto antes de pedir una compra."], ["Equipos digitales", "Ordenar tareas, datos y personas alrededor de un flujo que hoy se dispersa."], ["Operaciones en evolución", "Conectar herramientas sin acumular otra capa de fricción."]].map(([title, copy]) => <article key={title}><span>↗</span><h3>{title}</h3><p>{copy}</p></article>)}</div><Link className="button button--outline" href="/soluciones">Conocer soluciones <ArrowUpRight size={16} /></Link></div></section>

    <section className="section shell process-preview"><div className="section-heading"><div><p className="eyebrow">05 / Método</p><h2>Un proceso con ritmo,<br />no una cadena de entregables.</h2></div><p>Avanzamos por decisiones comprobables. Así evitamos que diseño, tecnología y negocio lleguen a conclusiones distintas.</p></div><div className="steps">{steps.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><Link href="/metodo" className="text-link section-link">Conocer el método <ArrowUpRight size={16} /></Link></section>

    <section className="faq section shell"><div><p className="eyebrow">06 / Preguntas frecuentes</p><h2>Antes de empezar,<br />hablemos claro.</h2></div><div className="faq-list"><details><summary>¿Cuándo tiene sentido contactar a AUREON?<span>+</span></summary><p>Cuando existe una necesidad de negocio que merece una respuesta digital pensada: explicar mejor una oferta, mejorar una compra, ordenar un proceso o diseñar un producto web.</p></details><details><summary>¿El alcance se puede definir desde una idea inicial?<span>+</span></summary><p>Sí. La primera conversación sirve para ordenar contexto y descubrir si conviene una fase de diagnóstico antes de diseñar o desarrollar.</p></details><details><summary>¿Incluyen mantenimiento e integraciones?<span>+</span></summary><p>Se revisan según el alcance. No se prometen integraciones, plazos o soporte sin conocer los sistemas y responsabilidades que intervienen.</p></details><details><summary>¿Qué necesitan de mi equipo?<span>+</span></summary><p>Acceso a quien conoce la oferta, al contenido disponible y a las decisiones que no pueden delegarse. AUREON ayuda a convertir ese conocimiento en una experiencia clara.</p></details></div></section>

    <section className="closing"><div className="shell closing__inside"><p className="eyebrow">SIGUIENTE PASO / 07</p><h2>Hagamos que tu presencia<br /><AnimatedText effect="squiggle-underline">trabaje con intención.</AnimatedText></h2><p>Comparte el punto en el que está tu proyecto. La conversación inicial sirve para entender si podemos aportar valor real.</p><Link className="button" href="/contacto">Iniciar una conversación <ArrowUpRight size={16} /></Link></div></section>
  </>;
}
