import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export const metadata: Metadata = {
  title: { default: "AUREON — Digital Business Solutions", template: "%s — AUREON" },
  description: "AUREON diseña sitios, e-commerce y plataformas que vuelven más clara una oferta y más simple su operación digital.",
  metadataBase: new URL("https://aureon.mx"),
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-MX"><body><a className="skip-link" href="#content">Saltar al contenido</a><Header /><main id="content">{children}</main><Footer /><WhatsAppButton variant="floating" /></body></html>;
}
