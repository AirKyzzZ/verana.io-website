import "./page.css";

export type PagePhotoName =
  | "chamber"
  | "handover"
  | "drawers"
  | "mason"
  | "building"
  | "letterboxes"
  | "library"
  | "server-hall"
  | "parliament"
  | "pylons"
  | "station"
  | "junction";

const WIDE = { dir: "pages", widths: [640, 1280, 1920], width: 1920, height: 1080 };

const PHOTOS: Record<
  PagePhotoName,
  { dir: string; widths: number[]; width: number; height: number }
> = {
  chamber: WIDE,
  handover: WIDE,
  drawers: WIDE,
  mason: WIDE,
  building: WIDE,
  letterboxes: WIDE,
  library: { dir: "home", widths: [640, 900, 1200, 1920], width: 1200, height: 675 },
  "server-hall": { dir: "home", widths: [640, 900, 1200, 1920], width: 1200, height: 675 },
  parliament: { dir: "home", widths: [640, 1200], width: 1200, height: 900 },
  pylons: { dir: "home", widths: [640, 900, 1200, 1920], width: 1200, height: 900 },
  station: { dir: "home", widths: [640, 900, 1200, 1920], width: 1200, height: 900 },
  junction: { dir: "home", widths: [640, 1200], width: 1200, height: 720 },
};

export const photoRatio = (name: PagePhotoName) => PHOTOS[name].width / PHOTOS[name].height;

export function PagePhoto({
  name,
  alt,
  sizes,
  position = "50% 50%",
  priority = false,
  className = "",
}: {
  name: PagePhotoName;
  alt: string;
  sizes: string;
  position?: string;
  priority?: boolean;
  className?: string;
}) {
  const photo = PHOTOS[name];
  const srcSet = (ext: string) =>
    photo.widths.map((w) => `/images/${photo.dir}/${name}-${w}.${ext} ${w}w`).join(", ");

  return (
    <picture className={`p-photo ${className}`}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <img
        src={`/images/${photo.dir}/${name}-${photo.widths[1]}.webp`}
        srcSet={srcSet("webp")}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        style={{ objectPosition: position }}
      />
    </picture>
  );
}
