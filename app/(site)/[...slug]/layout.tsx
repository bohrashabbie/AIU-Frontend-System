import type { Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteHead } from "@/components/SiteHead";
import { getPage, routeFromSlug } from "@/lib/content";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/*
 * Root layout for every migrated page. It lives under the dynamic segment so
 * it can give <body> the page-specific id and classes the stylesheets key on.
 */
export default async function SiteLayout({ children, params }: LayoutProps<"/[...slug]">) {
  const { slug } = await params;
  const page = getPage(routeFromSlug(slug));
  if (!page) notFound();

  return (
    <html lang="en">
      <SiteHead legacy />
      <body id={page.bodyId || undefined} className={page.bodyClass}>
        {children}
      </body>
    </html>
  );
}
