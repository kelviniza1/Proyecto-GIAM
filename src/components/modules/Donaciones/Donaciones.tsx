import { Link } from "react-router";
import { RiArrowRightLine, RiChat1Line, RiHeartLine, RiWallet3Line } from "react-icons/ri";

const baseUrl = import.meta.env.BASE_URL;

const steps = [
  {
    icon: <RiHeartLine size={24} aria-hidden />,
    title: "Elige tu aporte",
    description: "Tú decides si quieres colaborar y el monto que deseas aportar.",
  },
  {
    icon: <RiWallet3Line size={24} aria-hidden />,
    title: "Indica cómo pagar",
    description: "Cuéntanos cómo prefieres coordinar el pago; te confirmaremos los detalles.",
  },
  {
    icon: <RiChat1Line size={24} aria-hidden />,
    title: "Confirma con GIAM",
    description: "La solicitud se prepara por WhatsApp para que acuerdes directamente los pasos con nuestro equipo.",
  },
];

const Donaciones = () => (
  <main>
    <section className="donation-hero">
      <img
        className="donation-hero__image"
        src={`${baseUrl}images/donaciones/giam-ambiente.jpg`}
        alt="Barra de GIAM con su rótulo, estantes de bebidas y decoración cálida"
        fetchPriority="high"
      />
      <div className="donation-hero__overlay" aria-hidden="true" />
      <div className="container donation-hero__content">
        <p className="section-eyebrow">Crezcamos en comunidad</p>
        <h1>Apoya a GIAM</h1>
        <p>
          Tu aportación voluntaria es una forma de apoyar a nuestro bar y restaurante y ayudarnos a
          seguir compartiendo buenos momentos en Trojes.
        </p>
        <Link className="btn btn--primary" to="/formulario-donacion">
          Quiero aportar <RiArrowRightLine aria-hidden />
        </Link>
      </div>
    </section>

    <section className="container donation-how" aria-labelledby="donation-how-title">
      <header className="page-heading">
        <p className="section-eyebrow">Un proceso sencillo</p>
        <h2 id="donation-how-title">¿Cómo funciona?</h2>
        <p>El monto y la forma de pago los eliges tú. GIAM confirmará contigo cómo completar el aporte.</p>
      </header>
      <ol className="donation-steps">
        {steps.map((step, index) => (
          <li className="donation-step" key={step.title}>
            <span className="donation-step__number">0{index + 1}</span>
            <span className="donation-step__icon">{step.icon}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
      <aside className="donation-note">
        <p>Las aportaciones se coordinan directamente con GIAM. En esta página no se realizan ni se procesan pagos.</p>
        <Link className="donation-note__link" to="/formulario-donacion">Continuar al formulario <RiArrowRightLine aria-hidden /></Link>
      </aside>
    </section>
  </main>
);

export default Donaciones;
