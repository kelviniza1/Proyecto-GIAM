import { RiInstagramLine, RiWhatsappLine } from "react-icons/ri";
import { businessInfo, whatsappUrl } from "../../data/businessInfo";

// Mismo pie de página (.site-footer) que usa Inicio.
const SiteFooter = () => (
  <footer className="site-footer">
    <div className="container site-footer__inner">
      <div>
        <p className="site-footer__brand">GIAM</p>
        <p className="site-footer__text">{businessInfo.direccion}</p>
      </div>

      <div className="site-footer__social">
        <a
          className="social-link"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp"
        >
          <RiWhatsappLine size={22} aria-hidden />
        </a>
        <a
          className="social-link"
          href={businessInfo.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram de GIAM ${businessInfo.instagramHandle}`}
        >
          <RiInstagramLine size={22} aria-hidden />
        </a>
      </div>

      <p className="site-footer__copy">© 2026 GIAM Bar y Restaurante · Proyecto PW2 – Grupo H</p>
    </div>
  </footer>
);

export default SiteFooter;
