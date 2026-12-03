/*
 * The site is styled by its original stylesheets, served untouched from
 * /public so their relative url() references keep resolving. They are linked
 * here, in the original order, instead of being imported into the bundle.
 */
const stylesheets = [
  "https://use.typekit.net/rbm6dwj.css",
  "https://use.typekit.net/anb6men.css",
  "https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400,600,700",
  "/stylesheets/blocks/defaults.css",
  "/stylesheets/au2/site.css",
  "/stylesheets/blocks/slick.css",
];

/*
 * Migrated pages carry the old CMS's inline block scripts (sliders,
 * accordions, galleries, forms). Those expect these libraries to be loaded,
 * synchronously and in this order, before the content is parsed.
 */
const legacyScripts = [
  "/javascripts/jquery-1.11.0.min.js",
  "/javascripts/jquery.simplemodal.1.4.4.min.js",
  "/javascripts/jquery-ui-1.10.3.custom.min.js",
  "/javascripts/au2/jquery.lettering.min.js",
  "/javascripts/jquery.waypoints.min.js",
];

export function SiteHead({ legacy = false }: { legacy?: boolean }) {
  return (
    <head>
      {stylesheets.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      {legacy &&
        legacyScripts.map((src) => (
          // eslint-disable-next-line @next/next/no-sync-scripts -- see comment above
          <script key={src} src={src} />
        ))}
    </head>
  );
}
