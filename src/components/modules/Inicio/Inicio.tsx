import { Link } from "react-router";
import Header from "../../layout/Header";
import {
  RiArrowRightLine,
  RiInstagramLine,
  RiHeartLine,
  RiMapPinLine,
  RiTimeLine,
  RiWhatsappLine,
} from "react-icons/ri";
import Galeria, { type GaleriaImage } from "./Galeria";
import { businessInfo } from "../../../data/businessInfo";

const accesos = [
  {
    to: "/donaciones",
    titulo: "Donaciones",
    descripcion: "Conoce cómo apoyar el crecimiento de GIAM con una aportación voluntaria.",
    icon: <RiHeartLine size={26} />,
  },
  {
    to: "/formulario-donacion",
    titulo: "Formulario de donación",
    descripcion: "Indica tu aporte y coordina el método de pago directamente con GIAM.",
    icon: <RiHeartLine size={26} />,
  },
];

const baseUrl = import.meta.env.BASE_URL;

const galeriaImages: GaleriaImage[] = Array.from({ length: 12 }, (_, index) => {
  const numero = String(index + 1).padStart(2, "0");
  return {
    src: `${baseUrl}images/galeria/giam-${numero}.jpg`,
    alt: `Imagen ${index + 1}: ambiente y gastronomía de GIAM Bar y Restaurante`,
  };
});

const whatsappUrl = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(
  businessInfo.whatsappMensaje,
)}`;

const Inicio = () => {
  return (
    <div className="inicio">
      <Header />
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
              <Link className="btn btn--primary" to="/donaciones">
                Conoce las donaciones
              </Link>
              <Link className="btn btn--ghost" to="/formulario-donacion">
                Aportar a GIAM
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
            <p className="section-eyebrow">Apoya a GIAM</p>
            <h2 id="sectores-title">Tu apoyo nos ayuda a crecer</h2>
            <p>
              Conoce la iniciativa y, si deseas colaborar, coordina tu aportación con nuestro equipo.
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
