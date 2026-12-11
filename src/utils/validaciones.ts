export type CamposContacto = {
  nombre: string;
  correo: string;
  telefono: string;
  asunto: string;
  mensaje: string;
  acepto: boolean;
};

export type CampoContacto = keyof CamposContacto;
export type ErroresContacto = Partial<Record<CampoContacto, string>>;

export const LIMITES = {
  nombreMin: 3,
  nombreMax: 60,
  correoMax: 100,
  mensajeMin: 10,
  mensajeMax: 500,
} as const;

export const ASUNTOS = [
  { value: "consulta", label: "Consulta general" },
  { value: "reservacion", label: "Reservaciones y eventos" },
  { value: "menu", label: "Menú y pedidos" },
  { value: "sugerencia", label: "Sugerencia o comentario" },
  { value: "reclamo", label: "Queja o reclamo" },
] as const;

export const VALORES_INICIALES: CamposContacto = {
  nombre: "",
  correo: "",
  telefono: "",
  asunto: "",
  mensaje: "",
  acepto: false,
};

export const normalizarEspacios = (valor: string): string => valor.trim().replace(/\s+/g, " ");

const REGEX_NOMBRE = /^\p{L}+(?:[ '’-]\p{L}+)*$/u;

const REGEX_CORREO =
  /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

export const validarNombre = (valor: string): string => {
  const nombre = normalizarEspacios(valor);
  if (!nombre) return "Escribe tu nombre.";
  if (nombre.length < LIMITES.nombreMin) {
    return `El nombre debe tener al menos ${LIMITES.nombreMin} caracteres.`;
  }
  if (nombre.length > LIMITES.nombreMax) {
    return `El nombre no puede superar los ${LIMITES.nombreMax} caracteres.`;
  }
  if (!REGEX_NOMBRE.test(nombre)) {
    return "Usa solo letras, sin números ni símbolos.";
  }
  return "";
};

export const validarCorreo = (valor: string): string => {
  const correo = valor.trim();
  if (!correo) return "Escribe tu correo electrónico.";
  if (correo.length > LIMITES.correoMax) {
    return `El correo no puede superar los ${LIMITES.correoMax} caracteres.`;
  }
  const [local = ""] = correo.split("@");
  if (!REGEX_CORREO.test(correo) || correo.includes("..") || local.length > 64) {
    return "Ingresa un correo válido, por ejemplo nombre@correo.com.";
  }
  return "";
};

export const validarTelefono = (valor: string): string => {
  const limpio = valor.replace(/[\s\-()]/g, "");
  if (!limpio) return "";
  if (!/^(?:\+?504)?[2-9]\d{7}$/.test(limpio)) {
    return "Ingresa un teléfono hondureño de 8 dígitos, por ejemplo 3375-5424.";
  }
  return "";
};

export const validarAsunto = (valor: string): string => {
  if (!valor) return "Selecciona un asunto.";
  if (!ASUNTOS.some((asunto) => asunto.value === valor)) return "Selecciona un asunto de la lista.";
  return "";
};

export const validarMensaje = (valor: string): string => {
  const mensaje = normalizarEspacios(valor);
  if (!mensaje) return "Escribe tu mensaje.";
  if (mensaje.length < LIMITES.mensajeMin) {
    return `El mensaje debe tener al menos ${LIMITES.mensajeMin} caracteres.`;
  }
  if (valor.length > LIMITES.mensajeMax) {
    return `El mensaje no puede superar los ${LIMITES.mensajeMax} caracteres.`;
  }
  return "";
};

export const validarAceptacion = (valor: boolean): string =>
  valor ? "" : "Debes aceptar el uso de tus datos para poder enviar el mensaje.";

export const validarCampo = (campo: CampoContacto, valores: CamposContacto): string => {
  switch (campo) {
    case "nombre":
      return validarNombre(valores.nombre);
    case "correo":
      return validarCorreo(valores.correo);
    case "telefono":
      return validarTelefono(valores.telefono);
    case "asunto":
      return validarAsunto(valores.asunto);
    case "mensaje":
      return validarMensaje(valores.mensaje);
    case "acepto":
      return validarAceptacion(valores.acepto);
  }
};

export const CAMPOS_EN_ORDEN: CampoContacto[] = [
  "nombre",
  "correo",
  "telefono",
  "asunto",
  "mensaje",
  "acepto",
];

export const validarFormulario = (valores: CamposContacto): ErroresContacto => {
  const errores: ErroresContacto = {};
  for (const campo of CAMPOS_EN_ORDEN) {
    const mensaje = validarCampo(campo, valores);
    if (mensaje) errores[campo] = mensaje;
  }
  return errores;
};
