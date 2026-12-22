import Link from "next/link";
import "./page.css";
import { PagePhoto, type PagePhotoName } from "./PagePhoto";

export function NextPage({
  href,
  title,
  line,
  photo,
  position,
}: {
  href: string;
  title: string;
  line: string;
  photo: PagePhotoName;
  position?: string;
}) {
  return (
    <Link href={href} className="p-next on-purple">
      <span className="wrap p-next-in">
        <span className="p-next-copy">
          <span className="display p-next-title">{title}</span>
          <span className="p-next-line">{line}</span>
        </span>
        <span className="p-next-door">
          <PagePhoto name={photo} alt="" sizes="(min-width: 64rem) 40vw, 80vw" position={position} />
        </span>
        <svg viewBox="0 0 48 24" className="p-next-arrow" aria-hidden>
          <path d="M0 12H45M35 2l10 10-10 10" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </span>
    </Link>
  );
}
