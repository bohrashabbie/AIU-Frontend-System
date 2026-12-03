import type { NextConfig } from "next";
import oldRedirects from "./content/redirects.json";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // URLs that only forwarded to another page on the old site.
      ...Object.entries(oldRedirects as Record<string, string>).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // The old site paginated listings with `?p=N`; here each page of a
      // listing is its own pre-rendered route, so old links keep working.
      {
        // (Paths already in the new form are left alone, or this would loop.)
        source: "/:path((?!.*/page/\\d+$).*)",
        has: [{ type: "query", key: "p", value: "(?<page>\\d+)" }],
        destination: "/:path/page/:page",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
