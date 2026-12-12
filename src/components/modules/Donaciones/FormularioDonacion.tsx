import type { FormEvent } from "react";
import { useState } from "react";
import { RiArrowLeftLine, RiHeartLine } from "react-icons/ri";
import { Link } from "react-router";
import { businessInfo } from "../../../data/businessInfo";

const baseUrl = import.meta.env.BASE_URL;
const FormularioDonacion = () => {
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("nombre") ?? "").trim();
    const phone = String(form.get("telefono") ?? "").trim();
    const email = String(form.get("correo") ?? "").trim();
    const amount = Number(form.get("monto"));
    const method = String(form.get("metodo") ?? "");

    if (!name || !phone || !Number.isFinite(amount) || amount <= 0 || !method) return;

    const message = [
      "Hola GIAM, quisiera coordinar una aportación voluntaria.",
      `Nombre: ${name}`,
      `Teléfono: ${phone}`,
      email ? `Correo: ${email}` : "",
      `Monto: L ${amount.toFixed(2)}`,
      `Método preferido: ${method}`,
    ].filter(Boolean).join("\n");
    const url = `https://wa.me/${businessInfo.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setWhatsappUrl(url);
  };

  return (
    <main className="donation-form-page container">
      <div className="donation-form-layout">
        <section className="donation-form-main" aria-labelledby="donation-form-title">
          <Link className="donation-form-back" to="/donaciones"><RiArrowLeftLine aria-hidden /> Volver a donaciones</Link>
          <header className="page-heading">
            <p className="section-eyebrow">Tu apoyo cuenta</p>
            <h1 id="donation-form-title">Formulario de donación</h1>
            <p>Completa tus datos para coordinar una aportación voluntaria con el equipo de GIAM.</p>
          </header>

          <form className="donation-form" onSubmit={handleSubmit}>
            <div className="donation-form__intro"><RiHeartLine aria-hidden /><p>Cuéntanos cómo contactarte, el monto y tu método preferido. Confirmaremos los detalles contigo por WhatsApp.</p></div>
            <label htmlFor="donacion-nombre">Nombre completo <span aria-hidden="true">*</span></label>
            <input id="donacion-nombre" name="nombre" autoComplete="name" maxLength={100} required />

            <label htmlFor="donacion-telefono">Teléfono de contacto <span aria-hidden="true">*</span></label>
            <input id="donacion-telefono" name="telefono" type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+() .-]{8,24}" title="Ingresa un teléfono válido, con código de país si aplica." maxLength={24} required />

            <label htmlFor="donacion-correo">Correo electrónico <span className="field-optional">(opcional)</span></label>
            <input id="donacion-correo" name="correo" type="email" autoComplete="email" maxLength={254} />

            <label htmlFor="donacion-monto">Monto de tu aporte <span aria-hidden="true">*</span></label>
            <div className="donation-amount"><span aria-hidden="true">L</span><input id="donacion-monto" name="monto" type="number" min="1" step="0.01" inputMode="decimal" placeholder="0.00" required /></div>
            <p className="field-help">Monto expresado en lempiras hondureños (HNL).</p>

            <label htmlFor="donacion-metodo">Método de pago preferido <span aria-hidden="true">*</span></label>
            <select id="donacion-metodo" name="metodo" defaultValue="" required>
              <option value="" disabled>Selecciona una opción</option>
              <option value="Efectivo en el local">Efectivo en el local</option>
              <option value="Transferencia bancaria">Transferencia bancaria</option>
              <option value="Coordinar otro método">Prefiero coordinar otro método</option>
            </select>
            <p className="field-help">No se realiza ningún cobro en línea. GIAM confirmará contigo los pasos y detalles de pago.</p>

            <button className="btn btn--primary" type="submit">Coordinar por WhatsApp</button>
            {whatsappUrl && <p className="form-status" role="status">Tu solicitud está lista. Si WhatsApp no se abrió, <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">ábrelo aquí</a>; envía el mensaje y espera la confirmación de GIAM.</p>}
          </form>
        </section>

        <aside className="donation-form-aside">
          <img src={`${baseUrl}images/donaciones/giam-platillo.jpg`} alt="Platillo servido en GIAM con acompañamientos y salsa" loading="lazy" decoding="async" />
          <div><p className="section-eyebrow">Gracias por confiar</p><h2>Tu apoyo impulsa a GIAM</h2><p>La coordinación directa nos permite confirmar cada aporte y responder cualquier consulta.</p></div>
        </aside>
      </div>
    </main>
  );
};

export default FormularioDonacion;
