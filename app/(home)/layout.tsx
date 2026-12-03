import type { Metadata, Viewport } from "next";
import { SiteHead } from "@/components/SiteHead";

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

export default function HomeLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <SiteHead />
      <body id="body_home" className="body_home public">
        {children}
      </body>
    </html>
  );
}
