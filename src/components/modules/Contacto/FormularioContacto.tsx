import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { RiCheckboxCircleLine, RiErrorWarningLine, RiSendPlaneLine } from "react-icons/ri";
import CampoFormulario from "../../ui/CampoFormulario";
import {
  ASUNTOS,
  CAMPOS_EN_ORDEN,
  LIMITES,
  VALORES_INICIALES,
  normalizarEspacios,
  validarCampo,
  validarFormulario,
  type CampoContacto,
  type CamposContacto,
  type ErroresContacto,
} from "../../../utils/validaciones";

type Estado = "inactivo" | "enviando" | "enviado" | "error";

const FormularioContacto = () => {
  const [valores, setValores] = useState<CamposContacto>(VALORES_INICIALES);
  const [errores, setErrores] = useState<ErroresContacto>({});
  const [tocados, setTocados] = useState<Partial<Record<CampoContacto, boolean>>>({});
  const [estado, setEstado] = useState<Estado>("inactivo");
  const [trampa, setTrampa] = useState("");

  const actualizarError = (campo: CampoContacto, siguiente: CamposContacto) => {
    const mensaje = validarCampo(campo, siguiente);
    setErrores((previos) => {
      const copia = { ...previos };
      if (mensaje) copia[campo] = mensaje;
      else delete copia[campo];
      return copia;
    });
  };


  const manejarCambio = (
    evento: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = evento.target;
    const campo = name as CampoContacto;
    const nuevoValor = type === "checkbox" ? (evento.target as HTMLInputElement).checked : value;
    const siguiente = { ...valores, [campo]: nuevoValor };
    setValores(siguiente);
    if (estado === "enviado" || estado === "error") setEstado("inactivo");
    if (tocados[campo]) actualizarError(campo, siguiente);
  };

  const manejarBlur = (
    evento: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const campo = evento.target.name as CampoContacto;
    setTocados((previos) => ({ ...previos, [campo]: true }));
    actualizarError(campo, valores);
  };

  const manejarEnvio = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    if (estado === "enviando") return;

    const erroresFinales = validarFormulario(valores);
    setErrores(erroresFinales);
    setTocados(Object.fromEntries(CAMPOS_EN_ORDEN.map((campo) => [campo, true])));

    const primerInvalido = CAMPOS_EN_ORDEN.find((campo) => erroresFinales[campo]);
    if (primerInvalido) {
      document.getElementById(`contacto-${primerInvalido}`)?.focus();
      return;
    }

    if (trampa) {
      setEstado("enviado");
      return;
    }

    setEstado("enviando");
    try {

      const datos = {
        ...valores,
        nombre: normalizarEspacios(valores.nombre),
        correo: valores.correo.trim(),
        mensaje: normalizarEspacios(valores.mensaje),
      };
      await new Promise((resolver) => setTimeout(resolver, 900));
      void datos;
      setValores(VALORES_INICIALES);
      setErrores({});
      setTocados({});
      setEstado("enviado");
    } catch {
      setEstado("error");
    }
  };

  const hayErrores = Object.keys(errores).length > 0;
  const enviando = estado === "enviando";

  return (
    <form className="form" onSubmit={manejarEnvio} noValidate aria-describedby="contacto-resumen">
      {estado === "enviado" && (
        <div className="form__status form__status--ok" role="status">
          <RiCheckboxCircleLine size={22} aria-hidden />
          <div>
            <strong>¡Mensaje enviado!</strong>
            <span>Gracias por escribirnos. Te responderemos lo antes posible.</span>
          </div>
        </div>
      )}

      {estado === "error" && (
        <div className="form__status form__status--error" role="alert">
          <RiErrorWarningLine size={22} aria-hidden />
          <div>
            <strong>No se pudo enviar el mensaje</strong>
            <span>Inténtalo de nuevo o escríbenos por WhatsApp.</span>
          </div>
        </div>
      )}

      <p
        id="contacto-resumen"
        className={`form__summary${hayErrores ? " is-visible" : ""}`}
        role="alert"
      >
        {hayErrores && (
          <>
            <RiErrorWarningLine size={18} aria-hidden /> Revisa los campos marcados antes de
            enviar.
          </>
        )}
      </p>

      <CampoFormulario id="contacto-nombre" label="Nombre completo" error={errores.nombre} obligatorio>
        {(aria) => (
          <input
            {...aria}
            id="contacto-nombre"
            className="form__input"
            type="text"
            name="nombre"
            autoComplete="name"
            maxLength={LIMITES.nombreMax + 20}
            placeholder="Tu nombre y apellido"
            value={valores.nombre}
            onChange={manejarCambio}
            onBlur={manejarBlur}
          />
        )}
      </CampoFormulario>

      <div className="form__row">
        <CampoFormulario id="contacto-correo" label="Correo electrónico" error={errores.correo} obligatorio>
          {(aria) => (
            <input
              {...aria}
              id="contacto-correo"
              className="form__input"
              type="email"
              name="correo"
              autoComplete="email"
              inputMode="email"
              placeholder="nombre@correo.com"
              value={valores.correo}
              onChange={manejarCambio}
              onBlur={manejarBlur}
            />
          )}
        </CampoFormulario>

        <CampoFormulario
          id="contacto-telefono"
          label="Teléfono"
          error={errores.telefono}
          hint="8 dígitos, con o sin +504. Ej.: 3375-5424"
        >
          {(aria) => (
            <input
              {...aria}
              id="contacto-telefono"
              className="form__input"
              type="tel"
              name="telefono"
              autoComplete="tel"
              inputMode="tel"
              placeholder="3375-5424"
              value={valores.telefono}
              onChange={manejarCambio}
              onBlur={manejarBlur}
            />
          )}
        </CampoFormulario>
      </div>

      <CampoFormulario id="contacto-asunto" label="Asunto" error={errores.asunto} obligatorio>
        {(aria) => (
          <select
            {...aria}
            id="contacto-asunto"
            className="form__input form__select"
            name="asunto"
            value={valores.asunto}
            onChange={manejarCambio}
            onBlur={manejarBlur}
          >
            <option value="">Selecciona un asunto</option>
            {ASUNTOS.map((asunto) => (
              <option key={asunto.value} value={asunto.value}>
                {asunto.label}
              </option>
            ))}
          </select>
        )}
      </CampoFormulario>

      <CampoFormulario id="contacto-mensaje" label="Mensaje" error={errores.mensaje} obligatorio>
        {(aria) => (
          <>
            <textarea
              {...aria}
              id="contacto-mensaje"
              className="form__input form__textarea"
              name="mensaje"
              rows={5}
              placeholder="Cuéntanos en qué podemos ayudarte"
              value={valores.mensaje}
              onChange={manejarCambio}
              onBlur={manejarBlur}
            />
            <p
              className={`form__counter${valores.mensaje.length > LIMITES.mensajeMax ? " is-over" : ""}`}
              aria-live="polite"
            >
              {valores.mensaje.length}/{LIMITES.mensajeMax}
            </p>
          </>
        )}
      </CampoFormulario>

      <div className={`form__check${errores.acepto ? " has-error" : ""}`}>
        <input
          id="contacto-acepto"
          type="checkbox"
          name="acepto"
          checked={valores.acepto}
          aria-invalid={Boolean(errores.acepto)}
          aria-describedby={errores.acepto ? "contacto-acepto-error" : undefined}
          onChange={manejarCambio}
          onBlur={manejarBlur}
        />
        <label htmlFor="contacto-acepto">
          Acepto que GIAM use mis datos para responder a este mensaje.{" "}
          <span className="form__required" aria-hidden="true">
            *
          </span>
        </label>
      </div>
      {errores.acepto && (
        <p className="form__error" id="contacto-acepto-error" role="alert">
          {errores.acepto}
        </p>
      )}

      {/* Campo trampa anti-bots: oculto para personas y para lectores de pantalla. */}
      <div className="form__trampa" aria-hidden="true">
        <label htmlFor="contacto-sitioweb">No llenar este campo</label>
        <input
          id="contacto-sitioweb"
          type="text"
          name="sitioweb"
          tabIndex={-1}
          autoComplete="off"
          value={trampa}
          onChange={(evento) => setTrampa(evento.target.value)}
        />
      </div>

      <button className="btn btn--primary form__submit" type="submit" disabled={enviando}>
        <RiSendPlaneLine size={18} aria-hidden />
        {enviando ? "Enviando..." : "Enviar mensaje"}
      </button>
      <p className="form__legend">
        <span aria-hidden="true">*</span> Campo obligatorio
      </p>
    </form>
  );
};

export default FormularioContacto;
