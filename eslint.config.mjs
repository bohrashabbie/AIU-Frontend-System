import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // The page reuses the original site's static stylesheets and images as-is
    // (served from /public), so the bundler-oriented asset rules do not apply.
    rules: {
      "@next/next/no-css-tags": "off",
      "@next/next/no-img-element": "off",
      "@next/next/no-page-custom-font": "off",
      // Migrated pages run the old site's jQuery block scripts while the page
      // is parsed, so navigation must be full page loads, not <Link>.
      "@next/next/no-html-link-for-pages": "off",
      // Root layouts in the App Router render <head> directly.
      "@next/next/no-head-element": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Vendor scripts carried over from the old site, served as-is.
    "public/**",
  ]),
]);

export default eslintConfig;
