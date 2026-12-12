import { useState } from "react";
import { Link } from "react-router";
import Header from "../../layout/Header";

import {
  RiCalendarEventLine,
  RiGroupLine,
  RiHandHeartLine,
  RiInstagramLine,
  RiMapPinLine,
  RiMic2Line,
  RiMusic2Line,
  RiShareLine,
  RiStarLine,
  RiTimeLine,
  RiTrophyLine,
  RiWhatsappLine,
} from "react-icons/ri";

import { businessInfo } from "../../../data/businessInfo";

// --------------------------------------------------
// Tipos de eventos
// --------------------------------------------------

type CategoriaEvento = "Todos" | "Música" | "Deportes" | "Comunidad";

interface Evento {
  id: number;
  titulo: string;
  categoria: Exclude<CategoriaEvento, "Todos">;
  fecha: string;
  hora: string;
  descripcion: string;
  imagen: string;
}

// --------------------------------------------------
// Categorías
// --------------------------------------------------

const categorias: CategoriaEvento[] = [
  "Todos",
  "Música",
  "Deportes",
  "Comunidad",
];

// --------------------------------------------------
// Configuración de imágenes
// --------------------------------------------------

const baseUrl = import.meta.env.BASE_URL;

// --------------------------------------------------
// Información de eventos
// --------------------------------------------------

const eventosData: Evento[] = [
  {
    id: 1,
    titulo: "Viernes de Música en Vivo",
    categoria: "Música",
    fecha: "Todos los viernes",
    hora: "7:00 p. m. – 10:00 p. m.",
    descripcion:
      "Talento local en acústico acompañado de nuestras promociones en alitas, boneless y cervezas bien frías.",
    imagen: `${baseUrl}images/galeria/giam-02.jpg`,
  },
  {
    id: 2,
    titulo: "Tarde de Fútbol en Pantalla Grande",
    categoria: "Deportes",
    fecha: "Fines de semana",
    hora: "Según calendario de partidos",
    descripcion:
      "Vive los mejores encuentros nacionales e internacionales con ambiente de estadio y combos para compartir.",
    imagen: `${baseUrl}images/galeria/giam-04.jpg`,
  },
  {
    id: 3,
    titulo: "Noche Solidaria en Trojes",
    categoria: "Comunidad",
    fecha: "Último sábado del mes",
    hora: "5:00 p. m. – 9:30 p. m.",
    descripcion:
      "Parte de lo recaudado en combos seleccionados se destina a iniciativas escolares y comunitarias de nuestra zona.",
    imagen: `${baseUrl}images/galeria/giam-06.jpg`,
  },
  {
    id: 4,
    titulo: "Sábado de Karaoke & Amigos",
    categoria: "Música",
    fecha: "Todos los sábados",
    hora: "7:30 p. m. – 10:00 p. m.",
    descripcion:
      "Sube al escenario con tu grupo, disfruta de cócteles especiales y pasa una noche diferente en GIAM.",
    imagen: `${baseUrl}images/galeria/giam-08.jpg`,
  },
];

// --------------------------------------------------
// Formas de ayudar
// --------------------------------------------------

const formasDeAyudar = [
  {
    titulo: "Consume y recomienda lo local",
    descripcion:
      "Cada visita y recomendación a tus amigos impulsa el empleo y el crecimiento de emprendedores en Trojes.",
    icon: <RiStarLine size={24} aria-hidden />,
  },
  {
    titulo: "Comparte tu experiencia",
    descripcion:
      "Etiquétanos en Instagram como @giam cuando vengas a disfrutar. Nos ayudas a llegar a más personas.",
    icon: <RiShareLine size={24} aria-hidden />,
  },
  {
    titulo: "Súmate a noches benéficas",
    descripcion:
      "Participa en nuestras jornadas solidarias mensuales o propón una causa comunitaria para apoyar juntos.",
    icon: <RiHandHeartLine size={24} aria-hidden />,
  },
  {
    titulo: "Espacio para artistas locales",
    descripcion:
      "¿Eres músico, cantante o organizador cultural? Escríbenos para abrirte un espacio en nuestra agenda.",
    icon: <RiMic2Line size={24} aria-hidden />,
  },
];

// --------------------------------------------------
// Enlaces de WhatsApp
// --------------------------------------------------

const whatsappUrl = `https://wa.me/${businessInfo.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
  businessInfo.whatsappMensaje,
)}`;

const whatsappEventoUrl = `https://wa.me/${businessInfo.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
  "¡Hola GIAM! Quisiera información sobre eventos o cómo colaborar con ustedes.",
)}`;

// --------------------------------------------------
// Página de eventos
// --------------------------------------------------

const Eventos = () => {
  const [categoriaActiva, setCategoriaActiva] =
    useState<CategoriaEvento>("Todos");

  const eventosFiltrados =
    categoriaActiva === "Todos"
      ? eventosData
      : eventosData.filter(
          (evento) => evento.categoria === categoriaActiva,
        );

  // Iconos según la categoría del evento
  const getCategoriaIcon = (categoria: Evento["categoria"]) => {
    switch (categoria) {
      case "Música":
        return <RiMusic2Line size={15} aria-hidden />;
      case "Deportes":
        return <RiTrophyLine size={15} aria-hidden />;
      case "Comunidad":
        return <RiHandHeartLine size={15} aria-hidden />;
    }
  };

  return (
    <div className="eventos-page">

      {/* Encabezado compartido */}
      <Header />

      <main>

        {/* HERO */}
        <section className="eventos-hero">
          <div className="container eventos-hero__content">

            <p className="section-eyebrow">
              Comunidad &amp; Agenda
            </p>

            <h1>Eventos</h1>

            <p className="eventos-hero__text">
              Descubre nuestras noches especiales, celebra tus momentos
              importantes con nosotros y conoce cómo apoyar el talento
              y las causas locales junto a GIAM.
            </p>

            <div className="eventos-hero__actions">

              <a
                className="btn btn--primary"
                href={whatsappEventoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiWhatsappLine size={18} aria-hidden />
                Cotizar o proponer evento
              </a>

              <Link className="btn btn--ghost" to="/reservaciones">
                Reservar mesa
              </Link>

            </div>
          </div>
        </section>

        {/* AGENDA DE EVENTOS */}
        <section
          className="container eventos-section"
          aria-labelledby="agenda-title"
        >

          <div className="eventos-section__head">

            <div>
              <p className="section-eyebrow">
                Agenda GIAM
              </p>

              <h2 id="agenda-title">
                Próximos Eventos
              </h2>
            </div>

            {/* FILTROS */}
            <div
              className="eventos-filtros"
              role="tablist"
              aria-label="Filtrar eventos por categoría"
            >
              {categorias.map((categoria) => (

                <button
                  key={categoria}
                  type="button"
                  role="tab"
                  aria-selected={categoriaActiva === categoria}
                  className={`filtro-btn${
                    categoriaActiva === categoria ? " is-active" : ""
                  }`}
                  onClick={() => setCategoriaActiva(categoria)}
                >
                  {categoria}
                </button>

              ))}
            </div>

          </div>

          {/* TARJETAS DE EVENTOS */}
          <div className="eventos-grid">

            {eventosFiltrados.map((evento) => (

              <article
                key={evento.id}
                className="evento-card"
              >

                <div className="evento-card__media">

                  <img
                    src={evento.imagen}
                    alt={evento.titulo}
                    loading="lazy"
                  />

                  <span className="evento-card__badge">
                    {getCategoriaIcon(evento.categoria)}
                    {evento.categoria}
                  </span>

                </div>

                <div className="evento-card__body">

                  <h3>{evento.titulo}</h3>

                  <p className="evento-card__desc">
                    {evento.descripcion}
                  </p>

                  <ul className="evento-card__meta">

                    <li>
                      <RiCalendarEventLine size={16} aria-hidden />
                      <span>{evento.fecha}</span>
                    </li>

                    <li>
                      <RiTimeLine size={16} aria-hidden />
                      <span>{evento.hora}</span>
                    </li>

                  </ul>

                </div>
              </article>

            ))}

          </div>
        </section>

        {/* FORMAS DE AYUDAR */}
        <section
          className="container ayudar-section"
          aria-labelledby="ayudar-title"
        >

          <div className="section__head">

            <p className="section-eyebrow">
              Apoya lo nuestro
            </p>

            <h2 id="ayudar-title">
              ¿Cómo puedes ayudar?
            </h2>

            <p>
              GIAM es un punto de encuentro para nuestra comunidad.
              Hay muchas formas sencillas de apoyar el comercio local
              y sumarte a nuestras iniciativas.
            </p>

          </div>

          <div className="ayudar-grid">

            {formasDeAyudar.map((item) => (

              <article
                key={item.titulo}
                className="ayudar-card"
              >

                <span className="ayudar-card__icon">
                  {item.icon}
                </span>

                <h3>{item.titulo}</h3>

                <p>{item.descripcion}</p>

              </article>

            ))}

          </div>
        </section>

        {/* EVENTOS PRIVADOS */}
        <section
          className="container privados-section"
          aria-labelledby="privados-title"
        >

          <div className="privados-box">

            <div className="privados-box__content">

              <p className="section-eyebrow">
                Celebraciones a tu medida
              </p>

              <h2 id="privados-title">
                ¿Planeas un cumpleaños o evento privado?
              </h2>

              <p>
                Contamos con espacio, menú grupal y bebidas para reuniones
                familiares, cenas de amigos o actividades benéficas.
                Escríbenos y coordinamos todo contigo.
              </p>

              <ul className="privados-box__facts">

                <li>
                  <RiMapPinLine size={18} aria-hidden />
                  {businessInfo.direccion}
                </li>

                <li>
                  <RiGroupLine size={18} aria-hidden />
                  Atención para grupos y celebraciones
                </li>

              </ul>

            </div>

            <div className="privados-box__cta">

              <a
                className="btn btn--whatsapp"
                href={whatsappEventoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiWhatsappLine size={20} aria-hidden />
                Escribir por WhatsApp
              </a>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">

        <div className="container site-footer__inner">

          <div>

            <p className="site-footer__brand">
              GIAM
            </p>

            <p className="site-footer__text">
              {businessInfo.direccion}
            </p>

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

          <p className="site-footer__copy">
            © 2026 GIAM Bar y Restaurante · Proyecto PW2 – Grupo H
          </p>

        </div>
      </footer>

    </div>
  );
};

export default Eventos;