import { Link } from "react-router";
import {
  RiArrowRightLine,
  RiCupLine,
  RiDrinks2Line,
  RiFireLine,
  RiRestaurantLine,
  RiTakeawayLine,
} from "react-icons/ri";
import Header from "../../layout/Header";
import SiteFooter from "../../layout/SiteFooter";

const baseUrl = import.meta.env.BASE_URL;

const categorias = [
  {
    titulo: "Papas y entradas",
    descripcion: "Opciones para comenzar y compartir en la mesa.",
    productos: ["Papas"],
    icono: <RiRestaurantLine size={24} aria-hidden />,
  },
  {
    titulo: "Alitas y boneless",
    descripcion: "Favoritos de la casa para disfrutar con amigos.",
    productos: ["Alitas", "Boneless"],
    icono: <RiFireLine size={24} aria-hidden />,
  },
  {
    titulo: "Tacos y sándwiches",
    descripcion: "Sabores mexicanos y opciones para cualquier antojo.",
    productos: ["Tacos mexicanos", "Sándwiches"],
    icono: <RiTakeawayLine size={24} aria-hidden />,
  },
  {
    titulo: "Bebidas",
    descripcion: "Acompaña tu comida con algo refrescante.",
    productos: ["Bebidas frías", "Cócteles", "Cervezas nacionales"],
    icono: <RiDrinks2Line size={24} aria-hidden />,
  },
];

const Menu = () => (
  <div className="menu-page">
    <Header />
    <main>
      <section className="container menu-hero" aria-labelledby="menu-title">
        <div className="menu-hero__copy">
          <p className="section-eyebrow">Sabores para compartir</p>
          <h1 id="menu-title">Menú ilustrativo</h1>
          <p>
            Conoce algunas de las opciones de GIAM: papas, alitas, boneless, tacos mexicanos,
            sándwiches y bebidas.
          </p>
          <Link className="btn btn--primary" to="/reservaciones">
            Reserva tu mesa <RiArrowRightLine aria-hidden />
          </Link>
        </div>
        <figure className="menu-hero__figure">
          <img
            src={`${baseUrl}images/menu/ambiente-giam.jpg`}
            alt="Barra y refrigeradores de bebidas en GIAM Bar y Restaurante"
            fetchPriority="high"
          />
          <figcaption>Un espacio para disfrutar en buena compañía.</figcaption>
        </figure>
      </section>

      <section className="container menu-section" aria-labelledby="menu-categories-title">
        <header className="menu-section__heading">
          <p className="section-eyebrow">Nuestra cocina y bar</p>
          <h2 id="menu-categories-title">Elige algo para disfrutar</h2>
          <p>Una selección ilustrativa de los platillos y bebidas que encontrarás en GIAM.</p>
        </header>

        <div className="menu-categories">
          {categorias.map((categoria) => (
            <article className="menu-category" key={categoria.titulo}>
              <span className="menu-category__icon">{categoria.icono}</span>
              <h3>{categoria.titulo}</h3>
              <p>{categoria.descripcion}</p>
              <ul>
                {categoria.productos.map((producto) => <li key={producto}>{producto}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="container menu-feature" aria-label="Platillo de GIAM">
        <img
          src={`${baseUrl}images/menu/tacos-giam.jpg`}
          alt="Tacos mexicanos servidos con pico de gallo y salsas"
          loading="lazy"
          decoding="async"
        />
        <div>
          <span className="menu-category__icon"><RiCupLine size={24} aria-hidden /></span>
          <p className="section-eyebrow">Hecho para compartir</p>
          <h2>Buenos momentos alrededor de la mesa</h2>
          <p>
            Consulta en el local la disponibilidad y los precios del día. Para planear tu visita,
            envía una solicitud de reservación.
          </p>
          <Link className="menu-feature__link" to="/reservaciones">
            Solicitar reservación <RiArrowRightLine aria-hidden />
          </Link>
        </div>
      </section>

      <aside className="container menu-note" role="note">
        <p>
          Este menú es ilustrativo. Los productos, precios y disponibilidad pueden variar; consulta
          directamente con GIAM.
        </p>
      </aside>
    </main>
    <SiteFooter />
  </div>
);

export default Menu;
