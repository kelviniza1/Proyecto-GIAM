import { RiMapPinLine, RiTimeLine, RiWhatsappLine } from "react-icons/ri";
import Header from "../../layout/Header";
import SiteFooter from "../../layout/SiteFooter";
import { businessInfo, whatsappUrl } from "../../../data/businessInfo";
import FormularioReservaciones from "./FormularioReservaciones";

const Reservaciones = () => (
  <div className="contacto reservaciones">
    <Header />
    <main>
      <section className="container contacto__intro" aria-labelledby="reservaciones-title">
        <p className="section-eyebrow">Planea tu visita</p>
        <h1 id="reservaciones-title" className="contacto__title">Reservaciones</h1>
        <p>
          Comparte la fecha, hora y cantidad de personas. Enviaremos tu solicitud a GIAM por WhatsApp
          para confirmar disponibilidad.
        </p>
      </section>

      <section className="container contacto__grid" aria-label="Formulario e información de reservaciones">
        <div className="contacto__panel">
          <h2>Solicita una mesa</h2>
          <FormularioReservaciones />
        </div>

        <aside className="contacto__info" aria-label="Información del restaurante">
          <p className="section-eyebrow">Te esperamos</p>
          <h2>Detalles de GIAM</h2>
          <ul className="welcome__facts">
            <li className="fact">
              <span className="fact__icon"><RiMapPinLine size={22} aria-hidden /></span>
              <div><strong>Ubicación</strong><span>{businessInfo.direccion}</span></div>
            </li>
            <li className="fact">
              <span className="fact__icon"><RiTimeLine size={22} aria-hidden /></span>
              <div><strong>Horario</strong><span>{businessInfo.horario}</span></div>
            </li>
            <li className="fact">
              <span className="fact__icon"><RiWhatsappLine size={22} aria-hidden /></span>
              <div><strong>WhatsApp</strong><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{businessInfo.whatsapp}</a></div>
            </li>
          </ul>
          <p className="reservaciones__nota">
            Enviar una solicitud no confirma automáticamente la reserva. GIAM te responderá para
            confirmar la disponibilidad.
          </p>
        </aside>
      </section>
    </main>
    <SiteFooter />
  </div>
);

export default Reservaciones;
