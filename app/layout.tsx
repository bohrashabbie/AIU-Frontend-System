import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "American International University | Kuwait",
  description:
    "American International University provides an authentic western education to the students of Kuwait. Our university offers 4-year bachelor degree programs in the fields of Business, Design, and Engineering.",
  icons: { icon: { url: "/images/sites/au2/favicon.png", type: "image/png" } },
  appleWebApp: { capable: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        {stylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body id="body_home" className="body_home public">
        {children}
      </body>
    </html>
  );
}
