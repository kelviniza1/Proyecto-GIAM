import { RiInstagramLine, RiMapPinLine, RiTimeLine, RiWhatsappLine } from "react-icons/ri";
import SiteFooter from "../../layout/SiteFooter";
import SiteHeader from "../../layout/SiteHeader";
import FormularioContacto from "./FormularioContacto";
import { businessInfo, whatsappUrl } from "../../../data/businessInfo";

const Contacto = () => (
  <div className="contacto">
    <SiteHeader />

    <main>
      <section className="container contacto__intro" aria-labelledby="contacto-title">
        <p className="section-eyebrow">Escríbenos</p>
        <h1 id="contacto-title" className="contacto__title">
          Contáctenos
        </h1>
        <p>
          ¿Tienes una consulta, quieres reservar o dejarnos un comentario? Llena el formulario y
          te responderemos lo antes posible.
        </p>
      </section>

      <section className="container contacto__grid" aria-label="Formulario e información de contacto">
        <div className="contacto__panel">
          <h2>Envíanos un mensaje</h2>
          <FormularioContacto />
        </div>

        <aside className="contacto__info" aria-label="Datos de contacto">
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
                <strong>WhatsApp</strong>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {businessInfo.whatsapp}
                </a>
              </div>
            </li>
            <li className="fact">
              <span className="fact__icon">
                <RiInstagramLine size={22} aria-hidden />
              </span>
              <div>
                <strong>Instagram</strong>
                <a href={businessInfo.instagram} target="_blank" rel="noopener noreferrer">
                  {businessInfo.instagramHandle}
                </a>
              </div>
            </li>
          </ul>
        </aside>
      </section>
    </main>

    <SiteFooter />
  </div>
);

export default Contacto;
