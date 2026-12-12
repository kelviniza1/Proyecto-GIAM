import { useState } from "react";
import { Link, Outlet } from "react-router";
import { RiCloseLine, RiInstagramLine, RiMenuLine, RiWhatsappLine } from "react-icons/ri";
import { businessInfo } from "../../data/businessInfo";

const navigation = [
  { to: "/", label: "Inicio" },
  { to: "/donaciones", label: "Donaciones" },
  { to: "/formulario-donacion", label: "Formulario de donación" },
];

const whatsappUrl = `https://wa.me/${businessInfo.whatsapp.replace(/\D/g, "")}`;
const currentYear = new Date().getFullYear();

const SiteLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a
        className="skip-link"
        href="#contenido"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("contenido")?.focus();
        }}
      >
        Saltar al contenido
      </a>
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
          <nav id="site-nav" className={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Navegación principal">
            <ul>
              {navigation.map(({ to, label }) => (
                <li key={to}><Link to={to} onClick={() => setMenuOpen(false)}>{label}</Link></li>
              ))}
            </ul>
            <a className="btn btn--whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <RiWhatsappLine size={18} aria-hidden /> WhatsApp
            </a>
          </nav>
        </div>
      </header>
      <div id="contenido" tabIndex={-1}><Outlet /></div>
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <p className="site-footer__brand">GIAM</p>
            <p className="site-footer__text">{businessInfo.direccion}</p>
          </div>
          <div className="site-footer__social">
            <a className="social-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">
              <RiWhatsappLine size={22} aria-hidden />
            </a>
            <a className="social-link" href={businessInfo.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram de GIAM ${businessInfo.instagramHandle}`}>
              <RiInstagramLine size={22} aria-hidden />
            </a>
          </div>
          <p className="site-footer__copy">© {currentYear} GIAM Bar y Restaurante · Proyecto PW2 – Grupo H</p>
        </div>
      </footer>
    </>
  );
};

export default SiteLayout;
