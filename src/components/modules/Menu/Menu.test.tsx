// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import Menu from "./Menu";

describe("Menu", () => {
  it("muestra las categorías conocidas y aclara que es ilustrativo", () => {
    render(<MemoryRouter><Menu /></MemoryRouter>);

    expect(screen.getByRole("heading", { name: /menú ilustrativo/i })).toBeTruthy();
    expect(screen.getByText("Papas", { exact: true })).toBeTruthy();
    expect(screen.getByText("Alitas y boneless", { exact: true })).toBeTruthy();
    expect(screen.getByText("Tacos mexicanos", { exact: true })).toBeTruthy();
    expect(screen.getByText("Sándwiches", { exact: true })).toBeTruthy();
    expect(screen.getByText(/precios y disponibilidad/i)).toBeTruthy();
  });
});
