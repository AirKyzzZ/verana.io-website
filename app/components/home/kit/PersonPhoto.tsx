import "./kit.css";

export type PersonName =
  | "aria"
  | "aria-phone"
  | "registrar"
  | "bank-hall"
  | "bank-counter"
  | "lender";

const PHOTOS: Record<
  PersonName,
  { widths: number[]; width: number; height: number; position: string }
> = {
  aria: { widths: [480, 960], width: 960, height: 1200, position: "50% 40%" },
  "aria-phone": { widths: [480, 960], width: 960, height: 1280, position: "50% 50%" },
  registrar: { widths: [480, 960], width: 960, height: 1280, position: "50% 25%" },
  "bank-hall": { widths: [480, 960], width: 960, height: 720, position: "65% 50%" },
  "bank-counter": { widths: [480, 960], width: 960, height: 540, position: "50% 50%" },
  lender: { widths: [480, 960], width: 960, height: 1280, position: "50% 25%" },
};

export function PersonPhoto({
  who,
  alt,
  sizes,
  position,
  className = "",
}: {
  who: PersonName;
  alt: string;
  sizes: string;
  position?: string;
  className?: string;
}) {
  const photo = PHOTOS[who];
  const srcSet = (ext: string) =>
    photo.widths.map((w) => `/images/home/${who}-${w}.${ext} ${w}w`).join(", ");

  return (
    <picture className={`k-photo ${className}`}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={`/images/home/${who}-${photo.widths[0]}.webp`}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: position ?? photo.position }}
      />
    </picture>
  );
}
