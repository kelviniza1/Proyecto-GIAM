import { describe, expect, it } from "vitest";
import {
  VALORES_INICIALES,
  validarAceptacion,
  validarAsunto,
  validarCorreo,
  validarFormulario,
  validarMensaje,
  validarNombre,
  validarTelefono,
} from "./validaciones";

describe("validarNombre", () => {
  it.each(["Christiam", "María José", "José Ñúñez", "O'Connor", "Ana-Lucía"])(
    "acepta %s",
    (valor) => expect(validarNombre(valor)).toBe(""),
  );

  it("rechaza vacío o solo espacios", () => {
    expect(validarNombre("")).not.toBe("");
    expect(validarNombre("     ")).not.toBe("");
  });

  it("rechaza menos de 3 caracteres", () => expect(validarNombre("Al")).not.toBe(""));
  it("rechaza más de 60 caracteres", () => expect(validarNombre("a".repeat(61))).not.toBe(""));

  it.each(["Juan123", "R2D2", "Ana@", "<script>", "Juan_Perez", "- Ana", "Ana -"])(
    "rechaza %s",
    (valor) => expect(validarNombre(valor)).not.toBe(""),
  );
});

describe("validarCorreo", () => {
  it.each(["a@b.com", "nombre.apellido@unicah.edu", "user+tag@correo.hn", "x_y@sub.dominio.org"])(
    "acepta %s",
    (valor) => expect(validarCorreo(valor)).toBe(""),
  );

  it.each([
    "",
    "sinarroba.com",
    "a@b",
    "a@b.c",
    "@correo.com",
    "a@@correo.com",
    "a b@correo.com",
    "a..b@correo.com",
    "a@correo..com",
    "a@-.com",
  ])("rechaza «%s»", (valor) => expect(validarCorreo(valor)).not.toBe(""));

  it("rechaza más de 100 caracteres", () => {
    expect(validarCorreo(`${"a".repeat(95)}@b.com`)).not.toBe("");
  });
});

describe("validarTelefono (opcional)", () => {
  it.each(["", "   ", "33755424", "3375-5424", "3375 5424", "+504 3375-5424", "504-9988-7766", "(504) 2222 3344"])(
    "acepta «%s»",
    (valor) => expect(validarTelefono(valor)).toBe(""),
  );

  it.each(["1234567", "123456789", "0375-5424", "1375-5424", "abcdefgh", "3375-542a", "+1 305 555 0100"])(
    "rechaza «%s»",
    (valor) => expect(validarTelefono(valor)).not.toBe(""),
  );
});

describe("validarAsunto", () => {
  it("acepta un asunto de la lista", () => expect(validarAsunto("consulta")).toBe(""));
  it("rechaza vacío", () => expect(validarAsunto("")).not.toBe(""));
  it("rechaza valores fuera de la lista", () => expect(validarAsunto("hackeo")).not.toBe(""));
});

describe("validarMensaje", () => {
  it("acepta un mensaje normal", () => expect(validarMensaje("Quisiera reservar una mesa")).toBe(""));
  it("acepta exactamente 500 caracteres", () => expect(validarMensaje("a".repeat(500))).toBe(""));
  it("rechaza vacío", () => expect(validarMensaje("")).not.toBe(""));
  it("rechaza solo espacios", () => expect(validarMensaje("            ")).not.toBe(""));
  it("rechaza menos de 10 caracteres reales", () => expect(validarMensaje("  hola  ")).not.toBe(""));
  it("rechaza más de 500 caracteres", () => expect(validarMensaje("a".repeat(501))).not.toBe(""));
});

describe("validarAceptacion", () => {
  it("acepta true", () => expect(validarAceptacion(true)).toBe(""));
  it("rechaza false", () => expect(validarAceptacion(false)).not.toBe(""));
});

describe("validarFormulario", () => {
  it("marca todos los campos obligatorios cuando está vacío", () => {
    const errores = validarFormulario(VALORES_INICIALES);
    expect(Object.keys(errores).sort()).toEqual(["acepto", "asunto", "correo", "mensaje", "nombre"]);
  });

  it("no devuelve errores con datos válidos", () => {
    const errores = validarFormulario({
      nombre: "Christiam Pérez",
      correo: "christiam@correo.com",
      telefono: "3375-5424",
      asunto: "reservacion",
      mensaje: "Hola, quiero reservar una mesa para seis personas.",
      acepto: true,
    });
    expect(errores).toEqual({});
  });
});
