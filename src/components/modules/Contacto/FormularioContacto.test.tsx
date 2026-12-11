// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import FormularioContacto from "./FormularioContacto";

afterEach(cleanup);

const llenarFormularioValido = async (usuario: ReturnType<typeof userEvent.setup>) => {
  await usuario.type(screen.getByLabelText(/nombre completo/i), "Christiam Pérez");
  await usuario.type(screen.getByLabelText(/correo electrónico/i), "christiam@correo.com");
  await usuario.type(screen.getByLabelText(/teléfono/i), "3375-5424");
  await usuario.selectOptions(screen.getByLabelText(/asunto/i), "reservacion");
  await usuario.type(screen.getByLabelText(/^mensaje/i), "Quiero reservar una mesa para seis.");
  await usuario.click(screen.getByLabelText(/acepto que giam/i));
};

describe("FormularioContacto", () => {
  it("al enviar vacío muestra los errores y enfoca el primer campo inválido", async () => {
    const usuario = userEvent.setup();
    render(<FormularioContacto />);

    await usuario.click(screen.getByRole("button", { name: /enviar mensaje/i }));

    expect(screen.getByText("Escribe tu nombre.")).toBeTruthy();
    expect(screen.getByText("Escribe tu correo electrónico.")).toBeTruthy();
    expect(screen.getByText("Selecciona un asunto.")).toBeTruthy();
    expect(screen.getByText("Escribe tu mensaje.")).toBeTruthy();
    expect(screen.getByText(/debes aceptar el uso de tus datos/i)).toBeTruthy();
    expect(screen.getByLabelText(/nombre completo/i)).toBe(document.activeElement);
    expect(screen.getByLabelText(/nombre completo/i).getAttribute("aria-invalid")).toBe("true");
  });

  it("valida al salir del campo y limpia el error al corregirlo", async () => {
    const usuario = userEvent.setup();
    render(<FormularioContacto />);
    const correo = screen.getByLabelText(/correo electrónico/i);

    await usuario.type(correo, "no-es-correo");
    await usuario.tab();
    expect(screen.getByText(/ingresa un correo válido/i)).toBeTruthy();

    await usuario.clear(correo);
    await usuario.type(correo, "ok@correo.com");
    expect(screen.queryByText(/ingresa un correo válido/i)).toBeNull();
  });

  it("no muestra error en un campo que el usuario aún no toca", async () => {
    const usuario = userEvent.setup();
    render(<FormularioContacto />);

    await usuario.type(screen.getByLabelText(/nombre completo/i), "Ana");
    expect(screen.queryByText("Escribe tu correo electrónico.")).toBeNull();
  });

  it("rechaza un teléfono inválido pero permite dejarlo vacío", async () => {
    const usuario = userEvent.setup();
    render(<FormularioContacto />);
    const telefono = screen.getByLabelText(/teléfono/i);

    await usuario.click(telefono);
    await usuario.tab();
    expect(screen.queryByText(/teléfono hondureño/i)).toBeNull();

    await usuario.type(telefono, "123");
    await usuario.tab();
    expect(screen.getByText(/teléfono hondureño/i)).toBeTruthy();
  });

  it("muestra el contador de caracteres del mensaje", async () => {
    const usuario = userEvent.setup();
    render(<FormularioContacto />);

    await usuario.type(screen.getByLabelText(/^mensaje/i), "Hola");
    expect(screen.getByText("4/500")).toBeTruthy();
  });

  it("con datos válidos envía, muestra confirmación y limpia el formulario", async () => {
    const usuario = userEvent.setup();
    render(<FormularioContacto />);

    await llenarFormularioValido(usuario);
    await usuario.click(screen.getByRole("button", { name: /enviar mensaje/i }));

    expect(screen.getByRole("button", { name: /enviando/i }).hasAttribute("disabled")).toBe(true);
    await waitFor(() => expect(screen.getByText("¡Mensaje enviado!")).toBeTruthy(), { timeout: 3000 });
    expect((screen.getByLabelText(/nombre completo/i) as HTMLInputElement).value).toBe("");
  });

  it("si el campo trampa tiene contenido no muestra errores ni envía de verdad (bot)", async () => {
    const usuario = userEvent.setup();
    render(<FormularioContacto />);

    await llenarFormularioValido(usuario);
    await usuario.type(document.getElementById("contacto-sitioweb")!, "spam");
    await usuario.click(screen.getByRole("button", { name: /enviar mensaje/i }));

    expect(screen.getByText("¡Mensaje enviado!")).toBeTruthy();

    expect((screen.getByLabelText(/nombre completo/i) as HTMLInputElement).value).toBe("Christiam Pérez");
  });
});
