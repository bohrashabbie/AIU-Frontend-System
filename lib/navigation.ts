export type NavLink = {
  label: string;
  href: string;
  target?: string;
};

export type NavSection = NavLink & {
  id?: string;
  rel?: string;
  children: NavLink[];
};

const ORG_CHART_PDF =
  "https://s3.amazonaws.com/hoth.bizango/assets/22172/AIU_Master_Organizational_Chart_-_Functional__Final__.pdf";

/** Marks links that the original site wires to `javascript:void(0)`. */
export const VOID_HREF = "#void";

export const mainNav: NavSection[] = [
  {
    label: "Admissions",
    href: "/new-admissions",
    id: "nav_7cdc6ae10ef01e9b3aa8b4d7939623f9cd945338",
    rel: "admissions",
    children: [
      { label: "First Time Applicants", href: "/admissions" },
      { label: "Transfer Applicants", href: "/transfer-admissions" },
      { label: "Testing", href: "/testing" },
      { label: "Tuition Rates", href: "/tuition-rates" },
      { label: "FAQ", href: "/faqs" },
      { label: "Dual Enrollment", href: "/dual-enrollment" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    id: "nav_academics",
    rel: "academics",
    children: [
      { label: "Schools & Programs", href: "/academics" },
      { label: "Foundation Program", href: "/foundation-program" },
      { label: "Academic Catalog", href: "https://aiu.edu.kw/university-catalog" },
      { label: "Academic Calendar", href: "/academic-calendar" },
      { label: "Tutoring", href: "/life/tutoring" },
      { label: "Faculty at AIU", href: "https://faculty.aiu.edu.kw/public/faculty" },
    ],
  },
  {
    label: "About",
    href: "/about",
    id: "nav_about",
    rel: "about",
    children: [
      { label: "Overview", href: "/about" },
      { label: "Executive Leadership", href: "/about/leadership" },
      { label: "University Board", href: "/university-board" },
      { label: "Bylaws and Policies", href: "/bylaws-and-policies" },
      { label: "University Strategy", href: "/rise" },
      { label: "Organization Chart", href: ORG_CHART_PDF, target: "_blank" },
      { label: "Jobs at AIU", href: "/about/jobs-at-aiu" },
      { label: "Human Resources", href: "/about/human-resources" },
      { label: "Contact AIU", href: "/contact" },
      { label: "Campus", href: "/about/campus" },
    ],
  },
  {
    label: "Partnerships",
    href: "/partnerships",
    id: "nav_partnerships",
    rel: "partnerships",
    children: [{ label: "University Partnerships", href: "/partnerships" }],
  },
  {
    label: "Events & News",
    href: VOID_HREF,
    id: "nav_news",
    rel: "news",
    children: [
      { label: "Blogs", href: "/news" },
      { label: "AIU Kuwait International Film Festival", href: "/film-festival" },
      { label: "AI & Cybersecurity GCC Forum", href: "/ai-cybersecurity-forum" },
      { label: "Graduation at AIU", href: "/graduation-hub" },
    ],
  },
  {
    label: "Library",
    href: "/library",
    id: "nav_after",
    rel: "after",
    children: [
      { label: "Library Services", href: "/library" },
      { label: "Library Resources", href: "/library-resources" },
      { label: "Visit the Library", href: "/library-visit-us" },
    ],
  },
  {
    label: "Student Experience",
    href: "/life",
    id: "nav_studentlife",
    rel: "studentlife",
    children: [
      { label: "Orientation", href: "/life/orientation" },
      { label: "Get Involved", href: "/life/involved" },
      { label: "Clubs", href: "/life/clubs" },
      { label: "Health and Wellness", href: "/life/health-wellness" },
      { label: "Career Center", href: "/life/career-center" },
      { label: "Student Handbook", href: "/life/conduct-safety" },
      { label: "Wellbeing & Care", href: "/student-wellbeing-care" },
      { label: "Alumni", href: "/alumni" },
    ],
  },
];

export const careersLinks: NavLink[] = [
  { label: "Jobs at AIU", href: "/about/jobs-at-aiu" },
  { label: "Internships at AIU", href: "/executive-internship-program" },
];

export const quickLinks: NavLink[] = [
  { label: "myAIU", href: "https://my.aiu.edu.kw" },
  { label: "Office 365 Login", href: "https://portal.office.com/" },
  { label: "Banner Login", href: "https://appnav-prod.ec.aiu.edu.kw/applicationNavigator" },
  { label: "Alumni", href: "/alumni" },
];

/** The mobile menu carries one extra quick link (Zoom) compared to desktop. */
export const mobileQuickLinks: NavLink[] = [
  { label: "myAIU", href: "https://my.aiu.edu.kw" },
  { label: "Office 365 Login", href: "https://portal.office.com/" },
  { label: "Zoom Login", href: "https://aiu-edu-kw.zoom.us/" },
  { label: "Banner Login", href: "https://appnav-prod.ec.aiu.edu.kw/applicationNavigator" },
  { label: "Alumni", href: "/alumni" },
];
