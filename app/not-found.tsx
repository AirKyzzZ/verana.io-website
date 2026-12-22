import type { Metadata } from "next";
import Link from "next/link";
import { PageTop } from "./components/page/PageTop";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageTop
      layout="arch"
      photo="drawers"
      position="68% 82%"
      title="This page is not on the list"
      intro="The address may be mistyped, or the page may have moved."
    >
      <Link href="/" className="btn btn-paper">
        Go to the home page
      </Link>
    </PageTop>
  );
}
