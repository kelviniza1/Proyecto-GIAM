export type GaleriaImage = {
  src: string;
  alt: string;
  objectPosition?: string;
};

type GaleriaProps = {
  images: GaleriaImage[];
};

const Galeria = ({ images }: GaleriaProps) => {
  return (
    <ul className="galeria" aria-label="Galer��a de fotos de GIAM Bar y Restaurante">
      {images.map((image, index) => (
        <li className="galeria__item" key={image.src}>
          <figure className="galeria__figure">
            <img
              className="galeria__img"
              src={image.src}
              alt={image.alt}
              loading={index < 4 ? "eager" : "lazy"}
              decoding="async"
              style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
            />
          </figure>
        </li>
      ))}
    </ul>
  );
};

export default Galeria;
