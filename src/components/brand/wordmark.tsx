import Link from "next/link";

export function Wordmark({ href = "/", inverted = false }: { href?: string; inverted?: boolean }) {
  return (
    <Link className={`wordmark ${inverted ? "wordmark--inverted" : ""}`} href={href} aria-label="AUREON, inicio">
      <span aria-hidden="true" className="wordmark__glyph">A</span>
      <span>
        <span className="wordmark__name">AUREON</span>
        <span className="wordmark__descriptor">Digital business solutions</span>
      </span>
    </Link>
  );
}
