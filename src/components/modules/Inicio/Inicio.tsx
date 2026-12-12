import { useState } from "react";
import { Link } from "react-router";
import {
  RiArrowRightLine,
  RiCalendarCheckLine,
  RiCloseLine,
  RiInformationLine,
  RiInstagramLine,
  RiMapPinLine,
  RiMenuLine,
  RiRestaurantLine,
  RiTimeLine,
  RiWhatsappLine,
} from "react-icons/ri";
import Galeria, { type GaleriaImage } from "./Galeria";
import { businessInfo } from "../../../data/businessInfo";

const enlaces = [
  { to: "/", label: "Inicio" },
  { to: "/menu", label: "Menú" },
  { to: "/informacion", label: "Información" },
  { to: "/contacto", label: "Contacto" },
  { to: "/reservaciones", label: "Reservaciones" },
];

const accesos = [
  {
    to: "/menu",
    titulo: "Menú",
    descripcion: "Papas, alitas, boneless, tacos mexicanos, sándwiches y bebidas.",
    icon: <RiRestaurantLine size={26} />,
  },
  {
    to: "/informacion",
    titulo: "Información",
    descripcion: "Conoce la historia de GIAM, los horarios y cómo llegar.",
    icon: <RiInformationLine size={26} />,
  },
  {
    to: "/contacto",
    titulo: "Contacto",
    descripcion: "Escríbenos por WhatsApp o síguenos en Instagram.",
    icon: <RiWhatsappLine size={26} />,
  },
  {
    to: "/reservaciones",
    titulo: "Reservaciones",
    descripcion: "Reserva tu mesa y asegura tu lugar para compartir.",
    icon: <RiCalendarCheckLine size={26} />,
  },
];

const baseUrl = import.meta.env.BASE_URL;

const galeriaImages: GaleriaImage[] = Array.from({ length: 8 }, (_, index) => {
  const numero = String(index + 1).padStart(2, "0");
  const positions: Record<number, string> = {
    6: "center 30%",
    7: "center center",
  };
  return {
    src: `${baseUrl}images/galeria/giam-${numero}.jpg`,
    alt: `Foto ${index + 1} de GIAM Bar y Restaurante`,
    objectPosition: positions[index + 1],
  };
});

const whatsappUrl = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(
  businessInfo.whatsappMensaje,
)}`;

const Inicio = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="inicio">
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
              <RiWhatsappLine size={18} aria-hidden /> WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <img
            className="hero__img"
            src={`${baseUrl}images/galeria/giam-01.jpg`}
            alt="Ambiente del bar y restaurante GIAM"
          />
          <div className="hero__overlay" aria-hidden="true" />
          <div className="container hero__content">
            <p className="hero__eyebrow">{businessInfo.eslogan}</p>
            <h1 className="hero__title">
              GIAM <span>Bar &amp; Restaurante</span>
            </h1>
            <p className="hero__text">{businessInfo.descripcion}</p>
            <div className="hero__actions">
              <Link className="btn btn--primary" to="/menu">
                Ver el menú
              </Link>
              <Link className="btn btn--ghost" to="/reservaciones">
                Reservar mesa
              </Link>
            </div>
          </div>
        </section>

        <section className="container welcome" aria-labelledby="bienvenida-title">
          <div className="welcome__text">
            <p className="section-eyebrow">Nuestra esencia</p>
            <h2 id="bienvenida-title">Bienvenido a GIAM</h2>
            <p>
              GIAM nació para reunir a la gente de Trojes alrededor de una buena mesa. Cada platillo
              y cada bebida se preparan con dedicación para que tu visita sea una experiencia
              completa.
            </p>
            <p>
              Te esperamos en un ambiente relajado, ideal para compartir con familia y amigos,
              celebrar una ocasión especial o simplemente disfrutar de algo rico.
            </p>
          </div>

          <ul className="welcome__facts">
            <li className="fact">
              <span className="fact__icon">
                <RiMapPinLine size={22} aria-hidden />
              </span>
              <div>
                <strong>Ubicación</strong>
                <span>{businessInfo.direccion}</span>
              </div>
            </li>
            <li className="fact">
              <span className="fact__icon">
                <RiTimeLine size={22} aria-hidden />
              </span>
              <div>
                <strong>Horario</strong>
                <span>{businessInfo.horario}</span>
              </div>
            </li>
            <li className="fact">
              <span className="fact__icon">
                <RiWhatsappLine size={22} aria-hidden />
              </span>
              <div>
                <strong>Contacto</strong>
                <span>WhatsApp e Instagram {businessInfo.instagramHandle}</span>
              </div>
            </li>
          </ul>
        </section>

        <section className="container sectores" aria-labelledby="sectores-title">
          <div className="sectores__head">
            <p className="section-eyebrow">Explora el portal</p>
            <h2 id="sectores-title">Todo lo que GIAM tiene para ti</h2>
            <p>
              Navega por las secciones del portal para conocer el menú, la información del local,
              los medios de contacto y el sistema de reservaciones.
            </p>
          </div>

          <div className="sectores__grid">
            {accesos.map((acceso) => (
              <Link key={acceso.to} to={acceso.to} className="acceso">
                <span className="acceso__icon" aria-hidden="true">
                  {acceso.icon}
                </span>
                <h3>{acceso.titulo}</h3>
                <p>{acceso.descripcion}</p>
                <span className="acceso__link">
                  Ver sección <RiArrowRightLine size={18} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="container galeria-section" aria-labelledby="galeria-title">
          <div className="section__head">
            <p className="section-eyebrow">Nuestro ambiente</p>
            <h2 id="galeria-title">Galería GIAM</h2>
            <p>
              Un vistazo a nuestros platillos, bebidas y espacios. Fotografías reales de GIAM Bar y
              Restaurante.
            </p>
          </div>
          <Galeria images={galeriaImages} />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <p className="site-footer__brand">GIAM</p>
            <p className="site-footer__text">{businessInfo.direccion}</p>
          </div>

          <div className="site-footer__social">
            <a
              className="social-link"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escríbenos por WhatsApp"
            >
              <RiWhatsappLine size={22} aria-hidden />
            </a>
            <a
              className="social-link"
              href={businessInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram de GIAM ${businessInfo.instagramHandle}`}
            >
              <RiInstagramLine size={22} aria-hidden />
            </a>
          </div>

          <p className="site-footer__copy">© 2026 GIAM Bar y Restaurante · Proyecto PW2 – Grupo H</p>
        </div>
      </footer>
    </div>
  );
};

export default Inicio;
