import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  RiCloseLine, RiInstagramLine, RiMenuLine, RiWhatsappLine,
} from "react-icons/ri";
import { businessInfo } from "../../data/businessInfo";

const whatsappUrl = `https://wa.me/${businessInfo.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(businessInfo.whatsappMensaje)}`;

const enlaces = [
  { to: "/", label: "Inicio" },
  { to: "/programas", label: "Nuestros Programas" },
  { to: "/blog", label: "Blog" },
  { to: "/menu", label: "Menú" },
  { to: "/informacion", label: "Información" },
  { to: "/contacto", label: "Contacto" },
];

export default function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site-page">
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label="GIAM, ir al inicio">
            <span className="brand__mark">GIAM</span>
            <span className="brand__sub">Bar &amp; Restaurante</span>
          </Link>
          <button type="button" className="nav-toggle" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
          </button>
          <nav id="site-nav" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Navegación principal">
            <ul>{enlaces.map((item) => <li key={item.to}><Link to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</Link></li>)}</ul>
            <a className="btn btn--whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <RiWhatsappLine size={18} /> WhatsApp
            </a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div><p className="site-footer__brand">GIAM</p><p className="site-footer__text">{businessInfo.direccion}</p></div>
          <div className="site-footer__social">
            <a className="social-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><RiWhatsappLine size={22} /></a>
            <a className="social-link" href={businessInfo.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><RiInstagramLine size={22} /></a>
          </div>
          <p className="site-footer__copy">© 2026 GIAM Bar y Restaurante · Proyecto PW2 – Grupo H</p>
        </div>
      </footer>
    </div>
  );
}
