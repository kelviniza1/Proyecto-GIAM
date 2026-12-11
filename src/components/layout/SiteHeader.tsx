import { useState } from "react";
import { Link, NavLink } from "react-router";
import { RiCloseLine, RiMenuLine, RiWhatsappLine } from "react-icons/ri";
import { whatsappUrl } from "../../data/businessInfo";

const enlaces = [
  { to: "/", label: "Inicio" },
  { to: "/menu", label: "Menú" },
  { to: "/informacion", label: "Información" },
  { to: "/contacto", label: "Contacto" },
  { to: "/reservaciones", label: "Reservaciones" },
];

// Mismo encabezado y clases (.site-header, .nav-toggle, .site-nav) que usa Inicio.
const SiteHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand" aria-label="GIAM Bar y Restaurante, ir al inicio">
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
          {menuOpen ? <RiCloseLine size={24} aria-hidden /> : <RiMenuLine size={24} aria-hidden />}
        </button>

        <nav
          id="site-nav"
          className={`site-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Navegación principal"
        >
          <ul>
            {enlaces.map((enlace) => (
              <li key={enlace.to}>
                <NavLink to={enlace.to} end onClick={() => setMenuOpen(false)}>
                  {enlace.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            className="btn btn--whatsapp"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <RiWhatsappLine size={18} aria-hidden /> WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
};

export default SiteHeader;
