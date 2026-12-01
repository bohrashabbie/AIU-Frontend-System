import { CampusGrid } from "@/components/CampusGrid";
import { Chatbot } from "@/components/Chatbot";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { LogoBanner, Stats } from "@/components/Stats";
import { AlertBanner, ApplyRibbon } from "@/components/TopBanners";
import { WhatsNew } from "@/components/WhatsNew";

const organizationSchema = {
  "@context": "http://schema.org",
  "@type": "CollegeOrUniversity",
  url: "https://www.aiu.edu.kw/",
  name: "American International University",
  logo: "https://www.aiu.edu.kw/images/sites/au2/aiu-logo-header.png",
  description:
    "American International University provides an authentic western education to the students of Kuwait. Our university offers 4-year bachelor degree programs in the fields of Business, Design, and Engineering.",
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+96522262500", contactType: "customer service" },
  ],
  sameAs: [
    "https://twitter.com/aiu_kw",
    "https://www.snapchat.com/add/aiu_kw",
    "https://www.instagram.com/aiu_kw/",
    "https://www.linkedin.com/company/american-international-university-kuwait/",
  ],
};

export default function HomePage() {
  return (
    <>
      <Header />
      <ApplyRibbon />
      <AlertBanner />

      <div data-sortable="212214">
        <Hero />
        <Intro />
        <WhatsNew />
        <CampusGrid />
        <Stats />
        <LogoBanner />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <Footer />
      <Chatbot />
      {/*
        The original markup has a stray U+2028 (line separator) character here.
        It is invisible, but it produces one line of height at the end of the
        page - which is what makes room for the bottom "Website Design" bar
        (that bar has a -20px bottom margin). Kept so the layout matches.
      */}
      {" "}
    </>
  );
}
