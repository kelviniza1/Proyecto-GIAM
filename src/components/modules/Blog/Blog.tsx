import { Link } from "react-router";

import {
  RiArrowRightLine,
  RiCalendarLine,
  RiTimeLine,
} from "react-icons/ri";

import Header from "../../layout/Header";

// --------------------------------------------------
// Configuración de imágenes
// --------------------------------------------------

const baseUrl = import.meta.env.BASE_URL;

// --------------------------------------------------
// Publicaciones del blog
// --------------------------------------------------

const posts = [
  {
    category: "Gastronomía",
    date: "Novedades GIAM",
    read: "3 min de lectura",
    title: "Sabores para compartir: conoce nuestros favoritos",
    excerpt:
      "Desde alitas y boneless hasta tacos y sándwiches: descubre opciones ideales para disfrutar en compañía.",
    image: "giam-04.jpg",
    alt: "Comida servida en GIAM",
  },
  {
    category: "Experiencias",
    date: "Vida GIAM",
    read: "2 min de lectura",
    title: "Un buen momento siempre comienza alrededor de la mesa",
    excerpt:
      "Hay ocasiones que merecen una pausa, una buena conversación y un lugar cómodo para reunirse con amigos.",
    image: "giam-07.jpg",
    alt: "Espacio y ambiente de GIAM",
  },
  {
    category: "Bebidas",
    date: "Recomendaciones",
    read: "2 min de lectura",
    title: "Acompaña tu visita con algo refrescante",
    excerpt:
      "Completa tus platillos con bebidas frías y disfruta una experiencia llena de sabor.",
    image: "giam-10.jpg",
    alt: "Bebidas y ambiente de restaurante",
  },
  {
    category: "Comunidad",
    date: "En GIAM",
    read: "3 min de lectura",
    title: "GIAM: un espacio para crear recuerdos",
    excerpt:
      "Nos encanta ser parte de tus reuniones, celebraciones y momentos cotidianos. ¡Gracias por visitarnos!",
    image: "giam-11.jpg",
    alt: "Instalaciones de GIAM",
  },
];

// --------------------------------------------------
// Página del blog
// --------------------------------------------------

export default function Blog() {
  return (
  <>
    <Header />

      {/* HERO */}
      <section className="inner-hero inner-hero--blog">

        <img
          src={`${baseUrl}images/galeria/giam-06.jpg`}
          alt="Ambiente de GIAM Bar y Restaurante"
        />

        <div className="inner-hero__shade" />

        <div className="container inner-hero__content">

          <p className="section-eyebrow">
            Historias, sabores y experiencias
          </p>

          <h1>
            El Blog <span>de GIAM</span>
          </h1>

          <p>
            Ideas, recomendaciones y novedades para inspirarte
            a disfrutar cada visita.
          </p>

        </div>
      </section>

      {/* ENCABEZADO DEL BLOG */}
      <section className="container blog-heading">

        <div>

          <p className="section-eyebrow">
            Desde nuestra mesa
          </p>

          <h2>
            Lo que pasa en GIAM
          </h2>

          <p>
            Explora nuestras publicaciones y descubre un poco más
            de nuestra cocina y nuestro ambiente.
          </p>

        </div>
      </section>

      {/* PUBLICACIONES */}
      <section
        className="container blog-grid"
        aria-label="Publicaciones del blog"
      >

        {posts.map((post, index) => (

          <article
            className={`blog-card${
              index === 0 ? " blog-card--featured" : ""
            }`}
            key={post.title}
          >

            <div className="blog-card__image">

              <img
                src={`${baseUrl}images/galeria/${post.image}`}
                alt={post.alt}
                loading="lazy"
              />

              <span>
                {post.category}
              </span>

            </div>

            <div className="blog-card__body">

              <div className="blog-card__meta">

                <span>
                  <RiCalendarLine />
                  {post.date}
                </span>

                <span>
                  <RiTimeLine />
                  {post.read}
                </span>

              </div>

              <h3>
                {post.title}
              </h3>

              <p>
                {post.excerpt}
              </p>

              <Link
                to="/programas"
                className="text-link"
              >
                Explorar GIAM
                <RiArrowRightLine />
              </Link>

            </div>
          </article>

        ))}

      </section>

      {/* LLAMADO A LA ACCIÓN */}
      <section className="blog-bottom">

        <div className="container blog-bottom__inner">

          <div>

            <p className="section-eyebrow">
              Nos encantará recibirte
            </p>

            <h2>
              El próximo buen recuerdo puede ser aquí.
            </h2>

          </div>

          <Link
            className="btn btn--primary"
            to="/reservaciones"
          >
            Visítanos
          </Link>

        </div>
      </section>
      </>
  );
}