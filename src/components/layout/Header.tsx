
import { useState } from "react";
import { Link } from "react-router";
import {
  RiCloseLine,
  RiMenuLine,
  RiWhatsappLine,
} from "react-icons/ri";

import { businessInfo } from "../../data/businessInfo";

const enlaces = [
  { to: "/", label: "Inicio" },
  { to: "/menu", label: "Menú" },
  { to: "/eventos", label: "Eventos" },
  { to: "/informacion", label: "Información" },
  { to: "/programas", label: "Nuestros Programas" },
  { to: "/blog", label: "Blog" },
  { to: "/preguntas-frecuentes", label: "FAQ" },
  { to: "/contacto", label: "Contacto" },
  { to: "/reservaciones", label: "Reservaciones" },
  { to: "/eventos", label: "Eventos" },
];

const whatsappUrl = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(
  businessInfo.whatsappMensaje,
)}`;

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          to="/"
          className="brand"
          aria-label="GIAM Bar y Restaurante, ir al inicio"
        >
          <span className="brand__mark">GIAM</span>
          <span className="brand__sub">Bar &amp; Restaurante</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <RiCloseLine size={24} aria-hidden />
          ) : (
            <RiMenuLine size={24} aria-hidden />
          )}
        </button>

        <nav
          id="site-nav"
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Navegación principal"
        >
          <ul>
            {enlaces.map((enlace) => (
              <li key={enlace.to}>
                <Link to={enlace.to} onClick={() => setMenuOpen(false)}>
                  {enlace.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            className="btn btn--whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <RiWhatsappLine size={18} aria-hidden />
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
