import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contact-form";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export const metadata: Metadata = { title: "Contacto", description: "Inicia una conversación con AUREON sobre tu sitio, e-commerce, plataforma o proceso digital." };

export default function ContactPage() {
  return (
    <section className="contact-page shell">
      <div className="contact-page__intro">
        <p className="eyebrow">Contacto / AUREON</p>
        <h1>Cuéntanos lo que tu negocio necesita resolver.</h1>
        <p>Comparte el contexto que ya conoces. Si existe un buen punto de partida, lo usaremos para definir la siguiente conversación con claridad.</p>
        <div className="contact-page__aside">
          <span>Qué ayuda incluir</span>
          <ul>
            <li>Qué está ocurriendo hoy</li>
            <li>Qué debería funcionar mejor</li>
            <li>Quién decide y quién usa la experiencia</li>
            <li>El plazo que realmente importa</li>
          </ul>
        </div>
      </div>
      <div className="contact-panel">
        <p className="eyebrow">Solicitud de proyecto</p>
        <ContactForm />
      </div>
    </section>
  );
}
