"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand/wordmark";
import { navigation } from "@/lib/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <header className={`site-header ${compact ? "site-header--compact" : ""}`}>
      <div className="shell site-header__inside">
        <Wordmark />
        <nav className="site-nav" aria-label="Principal">
          {navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="button button--small header-cta" href="/contacto">Hablemos de tu proyecto <span aria-hidden="true">↗</span></Link>
        <button className="menu-button" type="button" onClick={() => setMenuOpen(true)} aria-label="Abrir menú" aria-expanded={menuOpen}>
          <Menu size={23} strokeWidth={1.5} />
        </button>
      </div>
      <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`} aria-hidden={!menuOpen}>
        <div className="shell mobile-menu__top">
          <Wordmark inverted />
          <button className="menu-button" type="button" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú">
            <X size={25} strokeWidth={1.5} />
          </button>
        </div>
        <nav className="mobile-menu__nav" aria-label="Navegación móvil">
          {navigation.map((item, index) => <Link onClick={() => setMenuOpen(false)} href={item.href} key={item.href}><span>0{index + 1}</span>{item.label}</Link>)}
          <Link className="button" onClick={() => setMenuOpen(false)} href="/contacto">Iniciar conversación <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
