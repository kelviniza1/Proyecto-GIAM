
import { useState } from "react";
import { Link } from "react-router";
import {
  RiAddLine,
  RiSubtractLine,
  RiQuestionAnswerLine,
  RiWhatsappLine,
  RiArrowRightLine,
} from "react-icons/ri";

import Header from "../../layout/Header";
import { businessInfo } from "../../../data/businessInfo";

const preguntas = [
  {
    pregunta: "¿Qué tipo de comidas ofrece GIAM?",
    respuesta:
      "En GIAM contamos con diferentes opciones gastronómicas, entre ellas papas, alitas, boneless, tacos mexicanos y sándwiches.",
  },
  {
    pregunta: "¿Qué bebidas puedo encontrar?",
    respuesta:
      "Nuestra propuesta incluye bebidas frías, cócteles y cervezas nacionales para acompañar tus comidas y disfrutar con amigos.",
  },
  {
    pregunta: "¿Dónde está ubicado GIAM Bar y Restaurante?",
    respuesta: `Nos encontramos en ${businessInfo.direccion}. ¡Será un gusto recibirte!`,
  },
  {
    pregunta: "¿Cuál es el horario de atención?",
    respuesta: `Nuestro horario de atención es: ${businessInfo.horario}.`,
  },
  {
    pregunta: "¿Cómo puedo comunicarme con GIAM?",
    respuesta:
      `Puedes escribirnos por WhatsApp al ${businessInfo.whatsapp} para solicitar información sobre nuestro restaurante y nuestros servicios.`,
  },
  {
    pregunta: "¿Puedo realizar una reservación?",
    respuesta:
      "Sí. Puedes visitar nuestra sección de reservaciones para conocer el proceso y solicitar una mesa.",
  },
  {
    pregunta: "¿Dónde puedo conocer más sobre GIAM?",
    respuesta:
      "Puedes explorar nuestro portal para conocer el restaurante, consultar el menú y descubrir nuestra galería de fotografías.",
  },
];

const PreguntasFrecuentes = () => {
  const [preguntaAbierta, setPreguntaAbierta] = useState<number | null>(0);

  const whatsappUrl = `https://wa.me/${businessInfo.whatsapp.replace(
    /\D/g,
    "",
  )}?text=${encodeURIComponent(businessInfo.whatsappMensaje)}`;

  const cambiarPregunta = (index: number) => {
    setPreguntaAbierta((actual) => (actual === index ? null : index));
  };

  return (
    <>
      <Header />

      <main className="preguntas-frecuentes">
        <section className="faq-hero">
          <div className="container faq-hero__content">
            <span className="section-eyebrow">
              <RiQuestionAnswerLine size={18} />
              CENTRO DE AYUDA
            </span>

            <h1>
              Preguntas <span>frecuentes</span>
            </h1>

            <p>
              Encuentra respuestas a las dudas más comunes sobre GIAM
              Bar y Restaurante.
            </p>
          </div>
        </section>

        <section className="container faq-contenido">
          <div className="faq-contenido__heading">
            <span className="section-eyebrow">
              ESTAMOS PARA AYUDARTE
            </span>

            <h2>¿En qué podemos ayudarte?</h2>

            <p>
              Selecciona una pregunta para conocer su respuesta.
            </p>
          </div>

          <div className="faq-lista">
            {preguntas.map((item, index) => {
              const abierta = preguntaAbierta === index;

              return (
                <article
                  className={`faq-item${abierta ? " is-open" : ""}`}
                  key={item.pregunta}
                >
                  <button
                    type="button"
                    className="faq-item__pregunta"
                    onClick={() => cambiarPregunta(index)}
                    aria-expanded={abierta}
                    aria-controls={`faq-respuesta-${index}`}
                  >
                    <span>{item.pregunta}</span>

                    {abierta ? (
                      <RiSubtractLine size={24} aria-hidden />
                    ) : (
                      <RiAddLine size={24} aria-hidden />
                    )}
                  </button>

                  {abierta && (
                    <div
                      className="faq-item__respuesta"
                      id={`faq-respuesta-${index}`}
                    >
                      <p>{item.respuesta}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="faq-contacto">
          <div className="container faq-contacto__content">
            <div>
              <span className="section-eyebrow">
                ¿NECESITAS MÁS INFORMACIÓN?
              </span>

              <h2>Estamos aquí para ayudarte</h2>

              <p>
                Si no encontraste la respuesta que buscabas,
                comunícate directamente con nuestro equipo.
              </p>
            </div>

            <div className="faq-contacto__acciones">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
              >
                <RiWhatsappLine size={20} />
                Escríbenos por WhatsApp
              </a>

              <Link to="/informacion" className="btn btn--ghost">
                Conoce GIAM
                <RiArrowRightLine size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default PreguntasFrecuentes;
