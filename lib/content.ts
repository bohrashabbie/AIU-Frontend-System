import fs from "node:fs";
import path from "node:path";

/**
 * Page content migrated from the old site (see tools/build-content.mjs).
 * This module is the only place that knows where content comes from, so a
 * CMS can replace the JSON files later without touching the page components.
 */
export type PageContent = {
  /** Route in this app, e.g. `/admissions` or `/news/page/2`. */
  path: string;
  /** Path on the old site, when it differs (pagination used `?p=`). */
  sourcePath: string;
  title: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  bodyId: string;
  bodyClass: string;
  /** Id of the main-menu entry to highlight, e.g. `nav_about`. */
  currentNav?: string;
  /** Main content area: everything between the header and the footer. */
  html: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content");

type PageIndex = Record<string, { file: string; title: string }>;

let cachedIndex: PageIndex | undefined;
function pageIndex(): PageIndex {
  cachedIndex ??= JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "index.json"), "utf8")) as PageIndex;
  return cachedIndex;
}

export function allPagePaths(): string[] {
  return Object.keys(pageIndex());
}

export function getPage(route: string): PageContent | undefined {
  const entry = pageIndex()[route];
  if (!entry) return undefined;
  return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "pages", entry.file), "utf8")) as PageContent;
}

/** `["news", "page", "2"]` -> `/news/page/2` */
export const routeFromSlug = (slug: string[]) => "/" + slug.map(decodeURIComponent).join("/");
