import { Link } from "react-router";
import {
  RiArrowRightLine,
  RiMapPinLine,
  RiTimeLine,
  RiWhatsappLine,
  RiRestaurantLine,
  RiBeerLine,
} from "react-icons/ri";

import { businessInfo } from "../../../data/businessInfo";
import Header from "../../layout/Header";

const baseUrl = import.meta.env.BASE_URL;

const Informacion = () => {
  return (
    <>
      <Header />
      <main className="informacion">

      {/* Presentación */}
      <section className="informacion-hero">
        <div className="container informacion-hero__content">
          <span className="section-eyebrow">
            CONÓCENOS
          </span>

          <h1>
            Más que un restaurante,
            <span> un lugar para compartir.</span>
          </h1>

          <p>
            {businessInfo.descripcion}
          </p>

          <Link to="/menu" className="btn btn--primary">
            Conoce nuestro menú
            <RiArrowRightLine />
          </Link>
        </div>
      </section>

      {/* Quiénes somos */}
      <section className="informacion-about container">
        <div className="informacion-about__image">
          <img
            src={`${baseUrl}images/galeria/giam-01.jpg`}
            alt="Ambiente y propuesta de GIAM Bar y Restaurante"
          />
        </div>

        <div className="informacion-about__content">
          <span className="section-eyebrow">
            QUIÉNES SOMOS
          </span>

          <h2>
            Bienvenidos a {businessInfo.nombre}
          </h2>

          <p>
            Somos un espacio dedicado a compartir buenos momentos
            alrededor de la comida y las bebidas.
          </p>

          <p>
            Nuestra propuesta reúne diferentes opciones gastronómicas,
            desde papas, alitas y boneless hasta tacos mexicanos y
            sándwiches, acompañados de bebidas para disfrutar
            en buena compañía.
          </p>

          <p>
            Queremos que cada visita sea una oportunidad para
            disfrutar, compartir y pasarla bien.
          </p>
        </div>
      </section>

      {/* Nuestra propuesta */}
      <section className="informacion-propuesta">
        <div className="container">
          <div className="section__head">
            <span className="section-eyebrow">
              LO QUE NOS CARACTERIZA
            </span>

            <h2>
              Nuestra propuesta
            </h2>

            <p>
              Una combinación de sabores y bebidas para diferentes
              gustos y momentos.
            </p>
          </div>

          <div className="informacion-propuesta__grid">

            <article className="informacion-card">
              <span className="informacion-card__icon">
                <RiRestaurantLine size={30} />
              </span>

              <h3>Variedad de comidas</h3>

              <p>
                Disfruta de papas, alitas, boneless, tacos mexicanos
                y sándwiches.
              </p>
            </article>

            <article className="informacion-card">
              <span className="informacion-card__icon">
                <RiBeerLine size={30} />
              </span>

              <h3>Bebidas para compartir</h3>

              <p>
                Encuentra bebidas frías, cócteles y cervezas
                nacionales para acompañar tus comidas.
              </p>
            </article>

            <article className="informacion-card">
              <span className="informacion-card__icon">
                <RiWhatsappLine size={30} />
              </span>

              <h3>Atención y contacto</h3>

              <p>
                Puedes comunicarte con nosotros para solicitar
                información y conocer nuestros servicios.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* Visítanos */}
      <section className="informacion-visitanos container">
        <div className="informacion-visitanos__content">
          <span className="section-eyebrow">
            TE ESPERAMOS
          </span>

          <h2>
            Ven a disfrutar de GIAM
          </h2>

          <p>
            Nos encantará recibirte y compartir contigo
            nuestra propuesta gastronómica.
          </p>

          <div className="informacion-dato">
            <RiMapPinLine size={24} />

            <div>
              <strong>Ubicación</strong>
              <p>{businessInfo.direccion}</p>
            </div>
          </div>

          <div className="informacion-dato">
            <RiTimeLine size={24} />

            <div>
              <strong>Horario</strong>
              <p>{businessInfo.horario}</p>
            </div>
          </div>

          <a
            href={`https://wa.me/${businessInfo.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(businessInfo.whatsappMensaje)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <RiWhatsappLine size={20} />
            Contáctanos por WhatsApp
          </a>
        </div>
      </section>

      {/* Navegación final */}
      <section className="informacion-final">
        <div className="container">
          <h2>
            ¡Te esperamos en {businessInfo.nombre}!
          </h2>

          <Link to="/" className="btn btn--ghost">
            Volver al inicio
            <RiArrowRightLine />
          </Link>
        </div>
      </section>

    </main>
    </>
  );
};

export default Informacion;
