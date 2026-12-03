import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Chatbot } from "@/components/Chatbot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { allPagePaths, getPage, routeFromSlug } from "@/lib/content";

export function generateStaticParams() {
  return allPagePaths().map((route) => ({ slug: route.slice(1).split("/") }));
}

export async function generateMetadata({ params }: PageProps<"/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(routeFromSlug(slug));
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    icons: { icon: { url: "/images/sites/au2/favicon.png", type: "image/png" } },
    appleWebApp: { capable: true },
    openGraph: page.ogImage ? { images: [page.ogImage] } : undefined,
  };
}

export default async function ContentPage({ params }: PageProps<"/[...slug]">) {
  const { slug } = await params;
  const page = getPage(routeFromSlug(slug));
  if (!page) notFound();

  return (
    <>
      <Header currentNav={page.currentNav} />
      {/*
        The main content is the page's migrated markup, including the old
        CMS's inline block scripts. The browser runs those while parsing, so
        the markup may already differ from the server's by hydration time.
      */}
      <div
        style={{ display: "contents" }}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
      <Footer />
      {/* eslint-disable-next-line @next/next/no-sync-scripts -- must run after the content above is parsed */}
      <script src="/javascripts/lazyload+io-polyfill.min.js" />
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src="/javascripts/site-legacy.js" />
      <Chatbot />
      {" "}
    </>
  );
}
