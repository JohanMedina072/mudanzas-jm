import { useState } from "react";
import { Logo, WA } from "./UI";
const links = [
  ["Inicio", "inicio"],
  ["Servicios", "servicios"],
  ["Nosotros", "nosotros"],
  ["Cobertura", "cobertura"],
  ["Proceso", "proceso"],
  ["Opiniones", "opiniones"],
  ["Preguntas", "preguntas"],
  ["Contacto", "contacto"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="container head">
        <Logo />
        <nav className={open ? "open" : ""}>
          {links.map(([a, b]) => (
            <a href={`#${b}`} onClick={() => setOpen(false)} key={b}>
              {a}
            </a>
          ))}
          <WA className="btn primary navcta">Cotizar ahora</WA>
        </nav>
        <WA className="btn primary deskcta">Cotizar por WhatsApp</WA>
        <button
          className="hamb"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
