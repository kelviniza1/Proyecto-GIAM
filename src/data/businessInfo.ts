export const businessInfo = {
  nombre: "GIAM Bar y Restaurante",
  eslogan: "Comidas, bebidas y buenos momentos",
  descripcion:
    "En GIAM Bar y Restaurante compartimos lo mejor de nuestra cocina y bar: papas, alitas, boneless, tacos mexicanos y sándwiches, acompañados de bebidas frías, cócteles y cervezas nacionales. Un espacio pensado para disfrutar en buena compañía.",
  direccion: "Salida a Danlí, media cuadra arriba de la Escuela Alfonso XIII",
  horario: "Lunes a domingo · 12:00 p. m. – 10:00 p. m.",
  whatsapp: "+504 3375-5424",
  whatsappMensaje: "¡Hola GIAM! Quiero más información.",
  instagram: "https://www.instagram.com/giamtipicos?bqrl=MXFmdmlyOXJ0eHptOA==",
  instagramHandle: "@giam",
};

export type BusinessInfo = typeof businessInfo;

// wa.me solo acepta dígitos: se quitan "+", espacios y guiones del número.
export const whatsappUrl = `https://wa.me/${businessInfo.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
  businessInfo.whatsappMensaje,
)}`;
