// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import FormularioReservaciones from "./FormularioReservaciones";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const llenarDatos = async (usuario: ReturnType<typeof userEvent.setup>) => {
  await usuario.type(screen.getByLabelText(/nombre completo/i), "Ana López");
  await usuario.type(screen.getByLabelText(/teléfono/i), "3375-5424");
  await usuario.type(screen.getByLabelText(/correo electrónico/i), "ana@correo.com");
  await usuario.type(screen.getByLabelText(/fecha/i), "2030-05-15");
  await usuario.type(screen.getByLabelText(/hora/i), "18:30");
  await usuario.type(screen.getByLabelText(/personas/i), "6");
  await usuario.type(screen.getByLabelText(/comentarios/i), "Mesa cerca de la ventana");
};

describe("FormularioReservaciones", () => {
  it("prepara la solicitud con los datos y la abre en WhatsApp", async () => {
    const usuario = userEvent.setup();
    const abrirVentana = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<FormularioReservaciones />);

    await llenarDatos(usuario);
    await usuario.click(screen.getByLabelText(/acepto que giam use mis datos/i));
    await usuario.click(screen.getByRole("button", { name: /solicitar reservación/i }));

    expect(abrirVentana).toHaveBeenCalledOnce();
    const url = abrirVentana.mock.calls[0][0] as string;
    const mensaje = new URL(url).searchParams.get("text");
    expect(url).toContain("https://wa.me/50433755424");
    expect(mensaje).toContain("Ana López");
    expect(mensaje).toContain("2030-05-15");
    expect(mensaje).toContain("18:30");
    expect(mensaje).toContain("6");
    expect(mensaje).toContain("Mesa cerca de la ventana");
    expect(screen.getByRole("status").textContent).toMatch(/espera la confirmación/i);
  });

  it("no prepara la solicitud sin consentimiento", async () => {
    const usuario = userEvent.setup();
    const abrirVentana = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<FormularioReservaciones />);

    await llenarDatos(usuario);
    await usuario.click(screen.getByRole("button", { name: /solicitar reservación/i }));

    expect(abrirVentana).not.toHaveBeenCalled();
    expect((screen.getByLabelText(/acepto que giam use mis datos/i) as HTMLInputElement).validity.valid).toBe(false);
  });

  it("rechaza el teléfono si no corresponde a un número hondureño válido", async () => {
    const usuario = userEvent.setup();
    const abrirVentana = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<FormularioReservaciones />);

    await llenarDatos(usuario);
    await usuario.click(screen.getByLabelText(/acepto que giam use mis datos/i));
    const telefono = screen.getByLabelText(/teléfono/i);
    await usuario.clear(telefono);
    await usuario.type(telefono, "++++++++");
    await usuario.click(screen.getByRole("button", { name: /solicitar reservación/i }));

    expect(abrirVentana).not.toHaveBeenCalled();
    expect((telefono as HTMLInputElement).validity.valid).toBe(false);
  });
});
