import { ArrowUpRight } from "lucide-react";

export function ProductVisual({ variant = "commerce" }: { variant?: "commerce" | "platform" | "systems" }) {
  return (
    <div className={`product-visual product-visual--${variant}`} aria-hidden="true">
      <div className="product-visual__chrome"><i /><i /><i /><span>{variant === "commerce" ? "atelier / collection" : variant === "platform" ? "workspace / overview" : "signal / workflow"}</span></div>
      {variant === "commerce" && <><div className="product-visual__product" /><div className="product-visual__copy"><b>La forma de presentar importa.</b><small>Colección / edición limitada</small><button>Explorar <ArrowUpRight size={14} /></button></div><div className="product-visual__price">$ 2,800 <small>MXN</small></div></>}
      {variant === "platform" && <><div className="product-visual__side"><span>Overview</span><span>Orders</span><span>Clients</span><span>Settings</span></div><div className="product-visual__bars"><b>Visión operativa</b><div><i /><i /><i /><i /><i /><i /></div><small>Lectura y acción en un solo lugar</small></div></>}
      {variant === "systems" && <><div className="product-visual__node node-a" /><div className="product-visual__node node-b" /><div className="product-visual__node node-c" /><svg viewBox="0 0 500 280"><path d="M90 88 C160 88, 160 175, 250 175 S340 80, 410 80" /></svg><p>Un flujo<br />con intención.</p></>}
    </div>
  );
}

export function EmblemVisual() {
  return <div className="emblem-visual" aria-hidden="true"><div className="emblem-visual__orbit" /><div className="emblem-visual__monogram">A</div><span className="emblem-visual__caption">ESTRATEGIA · DISEÑO · TECNOLOGÍA</span></div>;
}
