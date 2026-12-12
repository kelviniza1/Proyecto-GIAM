import { Link } from "react-router";
import { RiArrowRightLine, RiCalendarEventLine, RiRestaurant2Line, RiMusic2Line, RiGroupLine } from "react-icons/ri";
import Header from "../../layout/Header";

const baseUrl = import.meta.env.BASE_URL;
const programas = [
  { number: "01", icon: <RiRestaurant2Line />, title: "Experiencia gastronómica", text: "Disfruta una selección de sabores para compartir: alitas, boneless, tacos, sándwiches y mucho más.", image: "giam-02.jpg", alt: "Platillos preparados en GIAM" },
  { number: "02", icon: <RiGroupLine />, title: "Momentos para compartir", text: "Un espacio relajado para reunirte con familia y amigos, celebrar y crear buenos recuerdos alrededor de la mesa.", image: "giam-05.jpg", alt: "Ambiente de GIAM para compartir" },
  { number: "03", icon: <RiMusic2Line />, title: "Ambiente y entretenimiento", text: "Ven a disfrutar de un ambiente agradable, bebidas y una experiencia diferente en cada visita.", image: "giam-08.jpg", alt: "Ambiente del restaurante" },
];

export default function Programas() {
  return (
    <>
      <Header />
      <section className="inner-hero">
        <img src={`${baseUrl}images/galeria/giam-03.jpg`} alt="Experiencia gastronómica de GIAM" />
        <div className="inner-hero__shade" />
        <div className="container inner-hero__content">
          <p className="section-eyebrow">Descubre lo que tenemos para ti</p>
        <h1>Nuestros <span>Programas</span></h1>
        <p>Propuestas pensadas para disfrutar de la buena comida, compartir y vivir grandes momentos en GIAM.</p>
      </div>
    </section>
    <section className="container page-intro">
      <p className="section-eyebrow">Más que un restaurante</p>
      <h2>Una experiencia para cada ocasión</h2>
      <p>En GIAM queremos que cada visita sea especial. Conoce nuestras experiencias y encuentra el plan perfecto para disfrutar con quienes más quieres.</p>
    </section>
    <section className="container program-grid" aria-label="Programas de GIAM">
      {programas.map((item, i) => <article className={`program-card${i === 1 ? " program-card--reverse" : ""}`} key={item.number}>
        <div className="program-card__photo"><img src={`${baseUrl}images/galeria/${item.image}`} alt={item.alt} loading="lazy" /></div>
        <div className="program-card__body">
          <span className="program-card__number">{item.number}</span>
          <span className="program-card__icon">{item.icon}</span>
          <h3>{item.title}</h3><p>{item.text}</p>
          <Link className="text-link" to="/blog">Conoce más <RiArrowRightLine /></Link>
        </div>
      </article>)}
    </section>
    <section className="program-cta">
      <div className="container program-cta__inner">
        <div><p className="section-eyebrow">Tu próxima visita</p><h2>¡Ven a vivir la experiencia GIAM!</h2><p>Estamos listos para recibirte y ayudarte a organizar tu próxima salida.</p></div>
        <Link className="btn btn--primary" to="/reservaciones"><RiCalendarEventLine /> Planifica tu visita</Link>
      </div>
    </section>
      </>
  );
}