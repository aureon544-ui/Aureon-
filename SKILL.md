---
name: aureon-premium-digital-studio
version: 1.0.0
description: Guía de diseño, contenido y desarrollo para construir el sitio insignia premium de AUREON con React y Next.js.
---

# AUREON — Premium Digital Business Solutions

## 1. Misión de esta skill

Construye el sitio web insignia de **AUREON**, una firma digital que diseña y desarrolla sitios web, tiendas en línea, plataformas y experiencias digitales para negocios. El resultado debe sentirse como un proyecto de dirección de arte y desarrollo a medida, con una calidad visual comparable a un sitio cuya inversión de referencia fuera de **$80,000 MXN**.

Ese monto es una **referencia interna de nivel de calidad y percepción**, no una afirmación pública del precio real, una cotización ni una garantía de valor comercial. No muestres el monto como precio del servicio a menos que el propietario lo solicite expresamente.

La web debe comunicar, en los primeros cinco segundos: qué hace AUREON, a qué tipo de negocio ayuda, qué resultado ofrece y cuál es el siguiente paso para contactar. Debe inspirar confianza, justificar visualmente una inversión premium y convertir visitas en solicitudes de proyecto.

No entregues una plantilla genérica. No uses frases vacías de IA, bloques repetidos, gradientes decorativos sin propósito ni mockups que no representen un producto real. Cada sección debe tener una función, un mensaje propio y una composición deliberada.

## 2. Identidad de marca

### Nombre y descriptor
- Marca: **AUREON**.
- Descriptor recomendado: **DIGITAL BUSINESS SOLUTIONS**.
- Personalidad: poder sereno, elegancia editorial, precisión tecnológica, exclusividad y confianza.
- Voz: segura, clara, sobria, estratégica y cercana. Evita sonar arrogante, excesivamente juvenil o demasiado técnica.

### Paleta oficial
Utiliza estas variables como fuente única de verdad:

```css
:root {
  --aureon-black: #000000;
  --aureon-night: #001526;
  --aureon-deep-blue: #002B45;
  --aureon-tech-blue: #003B5C;
  --aureon-electric-gray: #BFC3C9;
  --aureon-cold-white: #F5F7FA;
  --aureon-muted: #8E9AA6;
  --aureon-line: rgba(191, 195, 201, 0.18);
}
```

- Fondo principal: azul noche `#001526`, alternado con negro para crear profundidad.
- Superficies: azul profundo `#002B45` y variaciones derivadas con transparencia.
- Acentos: azul tecnológico `#003B5C`, usado con moderación para líneas, estados activos y halos.
- Logotipo, títulos y detalles premium: gris eléctrico `#BFC3C9`.
- Texto claro: blanco frío `#F5F7FA`.
- No conviertas la web en una interfaz azul brillante. El azul debe sentirse profundo y controlado; el gris eléctrico conserva el protagonismo editorial.

### Logotipo
Usa el símbolo A estilizada con órbita diagonal y el wordmark AUREON de la identidad aprobada. El símbolo debe poder vivir solo como favicon, avatar y marca de agua; el lockup horizontal debe acompañarse del descriptor cuando exista espacio. No redibujes ni deformes el archivo original, no cambies sus proporciones y no apliques efectos que impidan su lectura en tamaños pequeños.

Archivos de marca esperados:
- `public/favicon.ico` — icono del navegador.
- `public/brand/aureon-mark.png` — símbolo cuadrado de alta resolución.
- `public/brand/aureon-lockup.png` — logotipo completo, si se proporciona como asset independiente.

### Tipografía
- Display y titulares: serif editorial de alto contraste, inspirada en revistas de lujo. Opciones a evaluar: Cormorant Garamond, Bodoni Moda o una serif premium licenciada.
- UI, navegación y cuerpo: sans-serif limpia y contemporánea, por ejemplo Manrope, Geist o Inter.
- Datos técnicos, etiquetas y microcopy: monospace discreta, por ejemplo Geist Mono.
- Usa `next/font` cuando sea posible para evitar saltos de carga. Comprueba la licencia de cualquier fuente antes de incorporarla.
- No uses la serif en párrafos largos ni sacrifiques legibilidad para imitar una portada de moda.

## 3. Dirección de arte

El diseño debe mezclar tres conceptos en una sola identidad:
1. **Signature:** wordmark editorial, letras cuidadas, espaciado refinado y símbolo A reconocible.
2. **Royal Emblem:** emblema geométrico y simétrico que transmita autoridad sin parecer un escudo genérico.
3. **Digital Prestige:** lenguaje tecnológico mediante geometría, líneas, profundidad, interfaces de producto y movimiento preciso.

La combinación final debe ser sobria y propia. No agregues coronas, leones, circuitos cliché, planetas, cohetes, chips o iconos genéricos de tecnología. La órbita de la A debe tener una razón visual y no competir con la legibilidad.

### Acabados visuales
- Fondos oscuros con variaciones tonales, textura casi imperceptible y luces azules muy localizadas.
- Bordes finos, reflejos metálicos controlados y sombras amplias, no negras y duras en todas las tarjetas.
- Glassmorphism únicamente en capas flotantes donde aporte profundidad; evita cubrir toda la web con paneles translúcidos.
- Mucho espacio negativo, jerarquía tipográfica fuerte y ritmos de composición deliberados.
- Fotografías y renders de alta calidad con dirección de arte consistente. Prioriza material propio o licenciado; evita fotos de stock obvias.

## 4. Stack técnico obligatorio

### Base
- React con TypeScript.
- Next.js con **App Router**.
- Tailwind CSS v4 para utilidades y tokens; CSS Modules o CSS global organizado para efectos complejos y estilos de marca.
- Server Components por defecto; Client Components solo para interacción, animación o APIs del navegador.
- Route Handlers y Server Actions de Next.js para la lógica backend necesaria.
- `next/image` para imágenes y `next/font` para tipografía.
- pnpm recomendado como gestor de paquetes, salvo que el repositorio existente utilice otro.

### Backend dentro de Next.js
Next.js será la capa full-stack. No crees un backend separado sin una necesidad concreta. Implementa Route Handlers para endpoints HTTP y Server Actions para mutaciones ligadas a formularios o acciones de interfaz. Mantén secretos, integraciones y acceso a datos exclusivamente en el servidor.

Para el formulario de proyectos:
- Validación compartida con Zod en servidor.
- Campos mínimos: nombre, correo, empresa (opcional), tipo de proyecto, presupuesto orientativo (opcional), plazo y descripción.
- Validación de formato, longitud y campos obligatorios.
- Protección anti-spam y rate limit; honeypot o CAPTCHA cuando la exposición pública lo requiera.
- Respuesta de éxito y error clara, accesible y no ambigua.
- No simules un envío exitoso si no existe una integración backend funcional.
- Si se persisten prospectos, usar PostgreSQL/Supabase o un proveedor aprobado por el propietario; separar repositorio, esquema y variables de entorno.
- Enviar notificaciones mediante proveedor de correo transaccional (por ejemplo Resend) solo después de configurar credenciales reales.
- Nunca exponer claves privadas, tokens, secretos SMTP o credenciales en el bundle del cliente.

### Estructura sugerida
Adapta la estructura al repositorio real; no destruyas convenciones existentes:

```text
src/
  app/
    (marketing)/
      page.tsx
      servicios/page.tsx
      soluciones/page.tsx
      proyectos/page.tsx
      proceso/page.tsx
      contacto/page.tsx
    api/
      leads/route.ts
    layout.tsx
    globals.css
  components/
    brand/
    layout/
    sections/
    motion/
    ui/
  features/
    leads/
      components/
      schemas/
      actions/
      services/
  lib/
    analytics/
    email/
    security/
    utils/
  styles/
public/
  brand/
  images/
  video/
```

Reglas:
- Componentes pequeños y con responsabilidad clara.
- Separa datos de contenido, componentes visuales y lógica de negocio.
- Evita archivos monolíticos y componentes de página con cientos de líneas.
- Tipado estricto; evita `any` salvo justificación documentada.
- No dupliques componentes, variantes ni tokens.
- No instales dependencias sin revisar compatibilidad, tamaño, mantenimiento y licencia.

## 5. Librerías de interfaz y ecosistema

### Sistema principal recomendado
Usa **shadcn/ui con Base UI** como punto de partida para componentes accesibles y personalizables. Mantén los componentes copiados y adaptados dentro del proyecto, con una sola capa visual coherente.

### Catálogo solicitado y política de selección
Las siguientes librerías deben considerarse parte del repertorio técnico de AUREON, pero **no deben instalarse todas simultáneamente**. Selecciona una sola fuente principal de componentes para evitar conflictos de estilos, accesibilidad, temas y peso de JavaScript.

- **shadcn/ui:** componentes propios del repositorio, gran capacidad de personalización. Opción principal.
- **Base UI:** primitivas headless y accesibles; ideal como base de componentes personalizados o integración de shadcn.
- **Mantine:** opción para paneles administrativos, formularios complejos, tablas, fechas y utilidades extensas.
- **Material UI (MUI):** opción cuando un dashboard empresarial necesita un ecosistema Material completo; evitar en la landing premium si su estética predeterminada rompe la identidad.
- **DaisyUI:** acelerador de prototipos o interfaces utilitarias Tailwind; no mezclar sus temas predeterminados con el sistema AUREON.
- **HeroUI:** alternativa para interfaces React modernas con componentes preestilizados y foco en accesibilidad; úsala en lugar de otra librería principal, no encima de ella.

### Librerías de apoyo
Evalúa e incorpora solo cuando aporten valor:
- **GSAP + `@gsap/react` + ScrollTrigger:** secuencias cinematográficas, timeline, pinned sections, scroll storytelling y animaciones de texto complejas.
- **Motion para React (`motion/react`):** transiciones de interfaz, gestos, estados hover, layout animations y scroll-linked animations ligeras.
- **Lenis:** desplazamiento suavizado opcional. Integrarlo con el sistema de animación elegido; no bloquear el scroll nativo ni introducir scroll-jacking.
- **Three.js / React Three Fiber:** solo para una pieza 3D realmente valiosa, como una presentación de producto o un objeto abstracto. Ofrecer fallback estático y carga diferida.
- **Lucide React:** iconografía consistente. No mezclar muchas familias de iconos.
- **Embla Carousel:** carruseles accesibles y ligeros cuando se necesite control preciso.
- **React Hook Form + Zod:** formularios extensos y validación robusta.
- **Resend:** correo transaccional para solicitudes de proyecto, cuando se configure.

### Regla anti-conflictos
No mezcles Mantine, MUI, DaisyUI, HeroUI y shadcn como sistemas visuales simultáneos. La landing debe usar una única gramática de componentes. Si una herramienta secundaria se usa para un control específico, adapta sus estilos a los tokens de AUREON y documenta por qué.

## 6. Arquitectura de contenido y sitemap

Crea una web de estudio digital, no un catálogo genérico de servicios. La navegación inicial recomendada:
- Inicio
- Servicios
- Soluciones
- Proyectos
- Método
- Contacto

Páginas o secciones opcionales cuando haya contenido real: Nosotros, Preguntas frecuentes, Insights/Journal y páginas de detalle de cada servicio.

### Propuesta de valor
La portada debe expresar que AUREON diseña y desarrolla experiencias digitales que convierten la presencia online de un negocio en una herramienta comercial. Habla de resultados concretos como claridad de marca, mejor experiencia de compra, captación de prospectos, automatización y operación digital; no prometas ventas o porcentajes que no puedas demostrar.

### Servicios a presentar
1. **Sitios web corporativos:** sitios estratégicos, rápidos, administrables y orientados a conversión.
2. **E-commerce:** tiendas online con catálogo, fichas de producto, carrito, checkout e integraciones necesarias.
3. **Plataformas web:** portales, dashboards, sistemas internos y herramientas hechas a medida.
4. **Experiencia y diseño UI/UX:** arquitectura de información, prototipos, sistemas visuales y accesibilidad.
5. **Automatización e integraciones:** conexión de procesos, formularios, CRM, pagos y servicios externos, según alcance.
6. **Optimización y evolución:** rendimiento, mantenimiento, mejoras de conversión y crecimiento del producto.

No presentes como disponible un servicio que todavía no puede entregarse. Diferencia capacidades actuales, servicios futuros y casos conceptuales.

### Portafolio y prueba social
- Incluye casos con contexto, reto, enfoque, solución y resultado.
- Nunca inventes clientes, logos, testimonios, métricas, premios, años de experiencia o proyectos entregados.
- Si aún no hay casos autorizados, usa **concept projects** claramente etiquetados: proyectos demostrativos creados por AUREON, no clientes reales.
- No uses una nube de logos falsos ni frases como “marcas líderes confían en nosotros” sin evidencia.
- Una tarjeta de proyecto debe mostrar el tipo de negocio, el problema resuelto, el alcance y una pieza visual potente.

## 7. Estructura de la página de inicio

La home debe sentirse como una presentación de marca editorial y una demostración de criterio digital.

1. **Preloader opcional:** aparición del símbolo AUREON, breve y sin retrasar el contenido. Máximo aproximado de 1.2–1.5 s, omitir cuando no sea necesario.
2. **Sticky header:** logotipo, navegación compacta y CTA “Hablemos de tu proyecto”.
3. **Hero:** tipográfico o split-screen 50/50. Titular contundente de hasta 8 palabras, subtítulo de una línea, CTA primario y enlace secundario. El mensaje debe quedar visible sin scroll en desktop y móvil.
4. **Proof strip:** datos, clientes o señales de confianza únicamente cuando sean verdaderos. En ausencia de datos, reemplazar por especialidades o principios de trabajo.
5. **Servicios principales:** grid editorial o Bento Grid con seis servicios, distintos pesos visuales y descripciones específicas.
6. **Proyecto destacado:** mockup o caso real con imagen grande, explicación del reto y enlace a detalle.
7. **Sección de enfoque:** mostrar cómo se conectan estrategia, diseño, desarrollo y evolución.
8. **Soluciones por tipo de negocio:** ejemplos concretos para servicios profesionales, comercio, marcas y operaciones digitales, sin afirmar resultados no probados.
9. **Método de trabajo:** diagnóstico, estrategia, diseño, desarrollo, lanzamiento y mejora.
10. **Bloque de conversión:** CTA directo, breve y visualmente memorable.
11. **FAQ:** responder dudas reales de alcance, tiempos, contenidos, dominio, mantenimiento, pagos e integraciones.
12. **Footer amplio:** navegación, servicios, datos de contacto reales, redes reales, newsletter solo si existe operación para gestionarla y aviso legal.

No conviertas todas las secciones en tarjetas flotantes iguales. Cambia el ritmo visual entre tipografía, imagen, espacio negativo, grids y secciones full-bleed.

## 8. Diccionario de layouts y patrones visuales

Utiliza los siguientes patrones como herramientas de composición, no como una lista que deba aparecer completa en una sola pantalla.

### Layouts
- **Bento Grid:** tarjetas asimétricas de varios tamaños sobre retícula de 4 columnas, radios de 24 px y gaps de 16 px; una tarjeta destacada. Úsalo para servicios, capacidades o métricas verdaderas.
- **Split Screen:** composición 50/50; texto, CTA y jerarquía a un lado, visual de alto impacto al otro.
- **Zigzag Layout:** bloques alternados de imagen y texto, invirtiendo el orden entre filas. Ideal para explicar procesos o beneficios.
- **Masonry Grid:** columnas con alturas distintas, útil para una galería de proyectos; cuidar el orden de lectura y evitar huecos accidentales.
- **Broken Grid:** asimetría editorial intencional, elementos que se superponen y titulares que cruzan el espacio visual sin perder legibilidad.
- **Full-bleed:** secciones o imágenes de borde a borde, con el texto dentro de un ancho de lectura controlado.
- **Single Column:** columna centrada, ancho aproximado de 680 px y line-height cercano a 1.6 para contenido largo.
- **12-column Grid:** retícula desktop de 12 columnas, gutters de 24 px y márgenes laterales de referencia de 80 px; adaptar en tablet y móvil. En móvil, usar 4 columnas o flujo natural.
- **Sidebar Layout:** navegación fija lateral para dashboards o áreas internas, no para la landing principal.

### Hero patterns
- **Hero Section:** explica qué es AUREON, para quién trabaja y qué acción seguir en menos de cinco segundos.
- **Video Hero:** video breve, muted, autoplay y loop, con poster, overlay oscuro y CTA; jamás sacrificar legibilidad o rendimiento.
- **Typographic Hero:** titular enorme con detalles pequeños y etiquetas monoespaciadas.
- **Product Mockup Hero:** interfaz dentro de laptop o teléfono, acompañada de elementos UI flotantes que correspondan al producto mostrado.
- **Logo Cloud:** solo logos reales con permiso. Sin cartera de clientes, sustituir por una franja de especialidades o un manifiesto.
- **Above the Fold:** propuesta de valor y CTA primario visibles en el primer viewport, probado en 1920×1080 y 390×844.

### Navegación
- Sticky header que reduzca su altura aproximadamente de 88 px a 64 px y gane un fondo translúcido al superar el umbral de scroll.
- Hamburger mobile con overlay de pantalla completa, navegación clara y cierre accesible.
- Mega menu solo si la cantidad de servicios lo justifica: columnas, descripciones cortas y una tarjeta destacada.
- Breadcrumbs en páginas internas, no necesariamente en la home.
- Scrollspy en páginas largas cuando realmente ayude a ubicarse.
- Fat footer con columnas de enlaces, contacto y fila legal.

### Componentes que deben estar disponibles en el sistema de diseño
Implementa y documenta versiones estilizadas de estos patrones según se necesiten:
- Toast, modal dialog, bottom sheet, side drawer y tooltip.
- Accordion, tabs, badges, chips, toggle switches y segmented controls.
- Carousel, skeleton loader, empty state y stepper.
- Avatar stack únicamente con personas reales y consentimiento; no inventar cifras sociales.
- Tab bar, onboarding y splash screen para aplicaciones o demos de producto, no como adorno de la web corporativa.
- Pull-to-refresh, swipe actions y FAB para contextos de app móvil o dashboard cuando la interacción lo requiera.
- Autocomplete search para formularios, catálogos o directorios con datos reales.
- Product card, Product Detail Page y cart drawer para proyectos e-commerce o demostraciones de tienda.

Todos los componentes interactivos deben tener estados default, hover, focus-visible, active, disabled, loading y error cuando corresponda. Deben funcionar con teclado y tacto.

## 9. Sistema de animación AUREON

La animación debe transmitir precisión y valor, no demostrar cuántos efectos puede ejecutar el sitio. Define una coreografía común: entrada de marca, revelado del hero, desplazamiento narrativo, interacciones y cierre. Evita que todas las secciones se muevan simultáneamente.

### Motor y reglas
- Usa **GSAP** para timelines complejas, SplitText/ScrambleText si la licencia y disponibilidad del plugin lo permiten, ScrollTrigger, pinning y secuencias cinematográficas.
- Usa **Motion** para animaciones de interfaz, gestos y transiciones React que no requieran timelines avanzadas.
- Evita implementar el mismo elemento con GSAP y Motion al mismo tiempo.
- En React, registra y limpia animaciones dentro del ciclo de vida del componente; prefiere `useGSAP` cuando corresponda.
- Utiliza `transform` y `opacity` siempre que sea posible; limita animación continua de filtros, blur, sombras y propiedades que provoquen layout o repaints costosos.
- Toda animación debe tener propósito, duración y easing consistentes. Evita movimientos bruscos, rebotes caricaturescos y loops innecesarios.
- Implementa `prefers-reduced-motion`; ofrecer alternativa estática y no esconder contenido esencial detrás de animaciones.
- En móvil, simplifica o desactiva efectos pesados; respeta touch, batería y rendimiento.

### Animaciones tipográficas obligatorias
Implementa como biblioteca de efectos reutilizables los siguientes 15 recursos indicados por el propietario. No es obligatorio ejecutar todos en el hero: distribúyelos con criterio a través del sitio.

1. **01 — Typewriter:** texto escrito progresivamente con cursor activo. Usar en una microfrase de apoyo, no en párrafos completos.
2. **02 — Mask Rise:** revelado vertical mediante contenedor `overflow: hidden`; las líneas ascienden desde debajo de la máscara.
3. **03 — Scramble Decode:** caracteres mezclados que se decodifican hasta formar el texto final; reservar para una etiqueta, palabra o dato breve.
4. **04 — Gradient Flow:** gradiente animado de movimiento lento y sutil en una palabra o acento; conservar contraste AA.
5. **05 — Word Stagger:** entrada escalonada palabra por palabra con intervalos cortos y ritmo editorial.
6. **06 — Blur In:** transición de desenfoque a nitidez; limitar radio y distancia temporal para evitar fatiga visual.
10. **Rotating Word:** carrusel 3D vertical que alterna beneficios o atributos; mantener altura reservada para evitar saltos de layout.
11. **Tracking Expand:** expansión cinemática de `letter-spacing` en una palabra o kicker; restaurar un espaciado legible.
14. **Wave:** oscilación senoidal suave entre letras; usar en una palabra corta y una sola vez por sección.
15. **Letter Flip:** rotación 3D sobre el eje Y, con perspectiva y backface controlados.
16. **Squiggle Underline:** subrayado SVG dinámico tipo onda, trazado con animación; debe seguir siendo decorativo y no interferir con el foco.
17. **3D Extrude:** volumen tipográfico por capas profundas; utilizar en un único titular o elemento de campaña, no en texto de lectura.
18. **Zoom Punch:** impacto de escala con onda expansiva concéntrica; reservar para una cifra, CTA o transición puntual.
19. **Strike & Replace:** tachado de una objeción o planteamiento antiguo y sustitución por una alternativa premium. No usar para manipular precios o descuentos ficticios.
20. **Split Halves:** separación horizontal de dos mitades que revela una palabra oculta; garantizar que lectores de pantalla reciban el contenido final una sola vez.

### Animaciones de interacción y scroll
Implementa, donde aporte al relato:
- **Hover states:** botones elevan alrededor de 2 px y ganan sombra; tarjetas pueden escalar discretamente hasta 1.02.
- **Microinteractions:** feedback instantáneo en botones, formularios, tabs, likes o estados de guardado.
- **Scroll reveal:** elementos aparecen al entrar en viewport con desplazamiento vertical cercano a 24 px y stagger controlado.
- **Parallax:** capas de fondo se desplazan más lento que el primer plano; usar amplitud pequeña.
- **Marquee:** banda de texto o especialidades en loop constante, pausable al hover y con contenido duplicado solo para continuidad visual.
- **Scroll-driven animation:** progreso o transformación ligada al scroll, preferentemente mediante transformaciones eficientes.
- **Pinned section:** contenido textual permanece fijo mientras cambian visuales o casos al lado; limitar duración y desactivar en pantallas pequeñas si perjudica la experiencia.
- **Magnetic button:** el CTA sigue al cursor unos pocos píxeles en desktop; nunca debe afectar su área real de clic ni existir como requisito para usarlo.
- **Text reveal:** titulares aparecen por líneas, palabras o letras, con alternativa reducida.
- **Count-up:** solo para métricas verificadas, con valor final presente en el DOM y sin inventar cifras.
- **Custom cursor:** únicamente en desktop y en galerías o demos; nunca reemplazar el cursor nativo en formularios o controles esenciales.
- **Page transition:** transición corta entre rutas si no perjudica navegación, accesibilidad, scroll restoration ni carga percibida.

### Coreografía sugerida
- Inicio: símbolo AUREON con entrada corta, wordmark nítido y línea de descriptor.
- Hero: Mask Rise + Word Stagger para el titular; un único efecto de acento (Tracking Expand, Gradient Flow o Scramble Decode).
- Servicios: scroll reveal y microinteracciones.
- Caso destacado: pinned section o parallax moderado.
- Cierre: Zoom Punch o Squiggle Underline en CTA final.

## 10. Contenido: original, concreto y no genérico

Escribe en español natural para negocios de México, salvo que el propietario pida una versión bilingüe. El texto debe sonar a un equipo que entiende problemas de negocio y sabe resolverlos con tecnología.

Evita frases usadas sin contexto como:
- “Lleva tu negocio al siguiente nivel”.
- “Transformamos tus ideas en realidad”.
- “Impulsa tu presencia digital”.
- “Soluciones innovadoras a tu medida”.
- “La tecnología del futuro”.

Puedes usar una frase de este tipo únicamente si se concreta con un problema, un método y una consecuencia verificable.

Ejemplo de dirección de copy, no texto obligatorio:
- Titular: “Tu negocio merece una presencia digital a su altura.”
- Apoyo: “Diseñamos sitios y plataformas que hacen más clara tu oferta, más simple la experiencia de tus clientes y más eficiente tu operación.”
- CTA principal: “Cuéntanos qué necesitas”.
- CTA secundario: “Explorar proyectos”.

Cada servicio debe tener:
1. Problema o necesidad a la que responde.
2. Qué se diseña o desarrolla.
3. Qué incluye y qué no incluye.
4. Para qué tipo de negocio es adecuado.
5. Próximo paso para cotizar.

No prometas posicionamiento SEO, facturación, conversión, velocidad, disponibilidad, integraciones o plazos garantizados si no existe alcance, auditoría y evidencia que lo respalde.

## 11. Requisitos de UX, accesibilidad y responsive

- Diseña desde móvil y escala a tablet y desktop; no reduzcas una composición desktop sin rediseñarla.
- Prueba al menos 390×844, 768×1024, 1440×900 y 1920×1080.
- Navegación completa por teclado y estados `focus-visible` evidentes.
- Contraste suficiente en texto, botones y estados; no uses gris tenue para contenido esencial.
- Semántica HTML correcta, landmarks, jerarquía de encabezados y labels explícitos en formularios.
- Modales y drawers deben gestionar foco, cerrar con Escape cuando corresponda y devolver el foco al disparador.
- Carruseles y menús deben tener controles accesibles, no depender solo del hover.
- Respeta `prefers-reduced-motion` y permite usar el sitio sin animaciones.
- No uses custom cursor como único indicador de interacción.
- Evita scroll horizontal accidental, saltos de layout, texto cortado y botones demasiado pequeños.

## 12. Rendimiento y calidad técnica

- Prioriza contenido y navegación antes de efectos visuales.
- Carga bajo demanda video, canvas 3D, galerías pesadas y animaciones no visibles.
- Usa formatos modernos de imagen, dimensiones correctas y `next/image`.
- Define poster para video hero; el video debe estar muted y tener alternativa estática.
- Evita autoplay con audio y no uses video como fondo si no agrega valor.
- Evita hidratar toda la página: conserva Server Components donde sea posible.
- Revisa peso de dependencias y limita bundles de animación.
- Evita layout shift reservando proporciones para imagen, video, mockups y texto animado.
- Añade metadatos por página, Open Graph, favicon, canonical cuando corresponda, sitemap y robots.
- Añade analytics solo con configuración y consentimiento apropiados; no inventes datos ni trackers.
- Verifica build de producción, consola sin errores, rutas funcionales y enlaces sin destinos falsos.

## 13. SEO y confianza

- Un H1 claro y único por página; estructura ordenada de H2/H3.
- Títulos y descripciones específicos por página, no repetidos.
- Texto alternativo útil para imágenes informativas; `alt=""` para decorativas.
- Datos estructurados únicamente con información real de la empresa y sus servicios.
- Incluye privacidad, términos y datos de contacto cuando sean necesarios para la operación.
- No muestres dirección, teléfono, correo, clientes, certificaciones o perfiles sociales inventados.
- No uses reviews, calificaciones o contadores falsos.

## 14. Proceso de trabajo del agente

Antes de cambiar código:
1. Inspecciona el repositorio, el framework, los scripts, dependencias y convenciones existentes.
2. Comprueba versiones reales en `package.json` y documentación oficial actual; no asumas APIs antiguas.
3. Identifica qué partes ya existen y reutiliza lo que esté bien implementado.
4. Presenta un plan breve por fases cuando la tarea sea amplia.

Durante la implementación:
1. Construye primero tokens, tipografías, navegación y sistema de componentes.
2. Implementa el hero y una sección completa como referencia de calidad.
3. Desarrolla el resto de secciones manteniendo variedad de layout y consistencia de marca.
4. Añade animaciones después de estabilizar estructura y contenido.
5. Conecta formularios y servicios backend con comportamiento real.
6. Revisa responsive, accesibilidad y rendimiento.

Al finalizar:
- Ejecuta lint, typecheck y build usando los scripts reales del proyecto.
- Corrige errores introducidos por los cambios.
- Reporta qué quedó implementado, qué depende de credenciales o contenido del propietario y cómo probarlo.
- No declares terminado algo que no se ejecutó o verificó.

## 15. Criterios de aceptación

La entrega se considera aceptable cuando:
- AUREON se reconoce sin depender del texto explicativo.
- El sistema de color, tipografía y logotipo es consistente.
- El primer viewport explica la propuesta de valor y ofrece una acción clara.
- La home usa una mezcla deliberada de hero, layouts editoriales, servicios, proyectos, método y contacto.
- Los textos son específicos, útiles y sin afirmaciones inventadas.
- Las 15 animaciones tipográficas solicitadas existen como efectos reutilizables o quedan documentadas con su punto de integración; las que se muestren en producción están aplicadas con criterio.
- Los patrones de interacción funcionan con mouse, teclado y pantalla táctil.
- Las librerías UI no se contradicen ni duplican el sistema de diseño.
- El formulario tiene validación y flujo real o declara claramente qué integración falta.
- No hay errores críticos, enlaces falsos, desbordamiento horizontal ni contenido inaccesible.
- La web es responsive, tiene alternativa `prefers-reduced-motion` y mantiene buen rendimiento.
- `lint`, `typecheck` y `build` finalizan sin errores atribuibles a la implementación.

## 16. Documentación oficial de referencia

Consulta la documentación correspondiente a las versiones instaladas antes de implementar APIs concretas:
- Next.js App Router: https://nextjs.org/docs/app
- Next.js Server and Client Components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Next.js Route Handlers: https://nextjs.org/docs/app/getting-started/route-handlers
- Tailwind CSS + Next.js: https://tailwindcss.com/docs/installation/framework-guides/nextjs
- shadcn/ui: https://ui.shadcn.com/docs
- Base UI: https://base-ui.com/react/overview/quick-start
- Mantine: https://mantine.dev/
- Material UI: https://mui.com/material-ui/
- DaisyUI: https://daisyui.com/docs/
- HeroUI: https://heroui.co/docs
- Motion for React: https://motion.dev/docs/react
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Lenis: https://motion.dev/docs/lenis

La documentación oficial y las versiones instaladas prevalecen sobre ejemplos antiguos de blogs, videos o respuestas generadas.
