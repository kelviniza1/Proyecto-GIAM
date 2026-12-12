import type { FormEvent } from "react";
import { useState } from "react";
import { RiCalendarCheckLine } from "react-icons/ri";
import { whatsappUrl as contactoWhatsapp } from "../../../data/businessInfo";
import { validarTelefono } from "../../../utils/validaciones";

const hoyLocal = (() => {
  const fecha = new Date();
  fecha.setMinutes(fecha.getMinutes() - fecha.getTimezoneOffset());
  return fecha.toISOString().slice(0, 10);
})();

type SolicitudReserva = {
  nombre: string;
  telefono: string;
  correo: string;
  fecha: string;
  hora: string;
  personas: string;
  comentarios: string;
};

const extraerSolicitud = (formulario: HTMLFormElement): SolicitudReserva => {
  const datos = new FormData(formulario);
  return {
    nombre: String(datos.get("nombre")).trim().replace(/\s+/g, " "),
    telefono: String(datos.get("telefono")).trim(),
    correo: String(datos.get("correo")).trim(),
    fecha: String(datos.get("fecha")),
    hora: String(datos.get("hora")),
    personas: String(datos.get("personas")),
    comentarios: String(datos.get("comentarios")).trim().replace(/\s+/g, " "),
  };
};

const construirMensaje = (solicitud: SolicitudReserva): string => {
  const lineas = [
    "Hola GIAM, quisiera solicitar una reservación.",
    `Nombre: ${solicitud.nombre}`,
    `Teléfono: ${solicitud.telefono}`,
    solicitud.correo ? `Correo: ${solicitud.correo}` : null,
    `Fecha: ${solicitud.fecha}`,
    `Hora: ${solicitud.hora}`,
    `Personas: ${solicitud.personas}`,
    solicitud.comentarios ? `Comentarios: ${solicitud.comentarios}` : null,
    "Quedo pendiente de la confirmación.",
  ];
  return lineas.filter((linea): linea is string => linea !== null).join("\n");
};

const construirUrlWhatsapp = (mensaje: string): string =>
  `${contactoWhatsapp.split("?")[0]}?text=${encodeURIComponent(mensaje)}`;

const FormularioReservaciones = () => {
  const [enlaceWhatsapp, setEnlaceWhatsapp] = useState<string | null>(null);

  const manejarEnvio = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    const campoTelefono = formulario.elements.namedItem("telefono");
    if (!(campoTelefono instanceof HTMLInputElement)) return;

    campoTelefono.setCustomValidity(validarTelefono(campoTelefono.value));
    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
    }
    campoTelefono.setCustomValidity("");

    const solicitud = extraerSolicitud(formulario);
    const url = construirUrlWhatsapp(construirMensaje(solicitud));

    setEnlaceWhatsapp(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="form" onSubmit={manejarEnvio}>
      <div className="form__row">
        <div className="form__field">
          <label className="form__label" htmlFor="reservacion-nombre">
            Nombre completo <span className="form__required" aria-hidden="true">*</span>
          </label>
          <input
            className="form__input"
            id="reservacion-nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            maxLength={100}
            placeholder="Tu nombre y apellido"
            required
          />
        </div>
        <div className="form__field">
          <label className="form__label" htmlFor="reservacion-telefono">
            Teléfono <span className="form__required" aria-hidden="true">*</span>
          </label>
          <input
            className="form__input"
            id="reservacion-telefono"
            name="telefono"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern="[0-9+() .-]{8,24}"
            title="Ingresa un teléfono hondureño válido de 8 dígitos, con +504 opcional."
            maxLength={24}
            placeholder="3375-5424"
            onChange={(evento) => evento.currentTarget.setCustomValidity("")}
            required
          />
        </div>
      </div>

      <div className="form__field">
        <label className="form__label" htmlFor="reservacion-correo">
          Correo electrónico <span className="form__optional">(opcional)</span>
        </label>
        <input
          className="form__input"
          id="reservacion-correo"
          name="correo"
          type="email"
          autoComplete="email"
          maxLength={254}
          placeholder="nombre@correo.com"
        />
      </div>

      <div className="form__row">
        <div className="form__field">
          <label className="form__label" htmlFor="reservacion-fecha">
            Fecha <span className="form__required" aria-hidden="true">*</span>
          </label>
          <input
            className="form__input"
            id="reservacion-fecha"
            name="fecha"
            type="date"
            min={hoyLocal}
            required
          />
        </div>
        <div className="form__field">
          <label className="form__label" htmlFor="reservacion-hora">
            Hora <span className="form__required" aria-hidden="true">*</span>
          </label>
          <input
            className="form__input"
            id="reservacion-hora"
            name="hora"
            type="time"
            min="12:00"
            max="22:00"
            aria-describedby="reservacion-hora-hint"
            required
          />
          <p className="form__hint" id="reservacion-hora-hint">Horario de atención: 12:00 p. m. a 10:00 p. m.</p>
        </div>
      </div>

      <div className="form__field">
        <label className="form__label" htmlFor="reservacion-personas">
          Número de personas <span className="form__required" aria-hidden="true">*</span>
        </label>
        <input
          className="form__input"
          id="reservacion-personas"
          name="personas"
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          placeholder="Ej. 4"
          required
        />
      </div>

      <div className="form__field">
        <label className="form__label" htmlFor="reservacion-comentarios">
          Comentarios <span className="form__optional">(opcional)</span>
        </label>
        <textarea
          className="form__input form__textarea"
          id="reservacion-comentarios"
          name="comentarios"
          rows={4}
          maxLength={300}
          placeholder="Indica alguna preferencia o detalle para tu visita"
        />
      </div>

      <div className="form__check">
        <input id="reservacion-consentimiento" name="acepto" type="checkbox" required />
        <label htmlFor="reservacion-consentimiento">
          Acepto que GIAM use mis datos para coordinar y responder a esta solicitud.{" "}
          <span className="form__required" aria-hidden="true">*</span>
        </label>
      </div>

      <button className="btn btn--primary form__submit" type="submit">
        <RiCalendarCheckLine size={18} aria-hidden /> Solicitar reservación
      </button>
      <p className="form__legend"><span aria-hidden="true">*</span> Campo obligatorio</p>

      {enlaceWhatsapp && (
        <p className="form__status form__status--ok" role="status">
          Tu solicitud está lista. Envíala por WhatsApp y espera la confirmación de GIAM. Si WhatsApp no se abrió,{" "}
          <a href={enlaceWhatsapp} target="_blank" rel="noopener noreferrer">ábrelo aquí</a>.
        </p>
      )}
    </form>
  );
};

export default FormularioReservaciones;
