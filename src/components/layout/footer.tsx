import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { navigation, services } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-intro"><Wordmark inverted /><p>Diseño y tecnología con una función comercial clara.</p></div>
        <div><p className="eyebrow">Navegación</p>{navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}<Link href="/contacto">Contacto</Link></div>
        <div><p className="eyebrow">Capacidades</p>{services.slice(0, 4).map((service) => <Link key={service.name} href="/servicios">{service.name}</Link>)}</div>
        <div>
          <p className="eyebrow">Conversación</p>
          <p className="footer-copy">Comparte el contexto de tu proyecto. Definiremos si AUREON es el equipo indicado antes de prometer una solución.</p>
          <Link className="footer-contact" href="/contacto">Escribir una solicitud <span>↗</span></Link>
          <WhatsAppButton variant="link" label="Escribir por WhatsApp ↗" />
        </div>
      </div>
      <div className="shell footer-base"><span>© {new Date().getFullYear()} AUREON</span><span>Digital Business Solutions — Contacto directo disponible.</span></div>
    </footer>
  );
}
