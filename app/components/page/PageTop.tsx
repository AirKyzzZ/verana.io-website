import "./page.css";
import { Keystone } from "../home/kit/Keystone";
import { PagePhoto, photoRatio, type PagePhotoName } from "./PagePhoto";

export function PageTop({
  title,
  intro,
  layout = "plain",
  photo,
  position,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  layout?: "arch" | "wide" | "plain";
  photo?: PagePhotoName;
  position?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="p-top on-purple" data-layout={layout}>
      <div className="wrap p-top-in">
        <div className="p-top-copy">
          <h1 className="display p-top-title">
            <span>{title}</span>
          </h1>
          {intro ? <p className="p-top-intro">{intro}</p> : null}
          {children ? <div className="p-top-actions">{children}</div> : null}
        </div>
        {photo && layout === "arch" ? (
          <div className="p-top-arch">
            <PagePhoto
              name={photo}
              alt=""
              sizes={`(min-width: 64rem) ${Math.round(45 * photoRatio(photo))}vw, ${Math.round(88 * photoRatio(photo))}vw`}
              position={position}
              priority
            />
            <Keystone />
          </div>
        ) : null}
      </div>
      {photo && layout === "wide" ? (
        <PagePhoto
          name={photo}
          alt=""
          sizes="(min-width: 48rem) 100vw, 160vw"
          position={position}
          priority
          className="p-top-wide"
        />
      ) : null}
    </section>
  );
}
