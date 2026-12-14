import { projects } from "../data/projects.js";

const FALLBACK_URL = "https://my-portfolio-seven-psi-23.vercel.app";

// Resolve the public site URL. Vite replaces import.meta.env at build time;
// the prerender script (Node) reads process.env instead.
const rawEnvUrl =
  (typeof process !== "undefined" && process.env?.VITE_SITE_URL) ||
  (typeof import.meta !== "undefined"
    ? import.meta.env?.VITE_SITE_URL
    : undefined);

const envUrl =
  typeof rawEnvUrl === "string" && rawEnvUrl.trim() && rawEnvUrl !== "undefined"
    ? rawEnvUrl.trim()
    : undefined;

export const SITE_URL = (envUrl || FALLBACK_URL).replace(/\/+$/, "");
export const SITE_NAME = "Yaser Mortaza Portfolio";
export const AUTHOR = "Yaser Mortaza";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT = "Yaser Mortaza — Front-End Developer";
export const EMAIL = "yasermurtaza1383@gmail.com";

const absolute = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: AUTHOR,
  alternateName: "Mohammad Yaser Mortaza",
  jobTitle: "Front-End Developer",
  description:
    "Front-end developer specializing in React.js, JavaScript, and Tailwind CSS, based in Kabul, Afghanistan.",
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  email: `mailto:${EMAIL}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kabul",
    addressCountry: "AF",
  },
  knowsAbout: [
    "React.js",
    "JavaScript",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "Responsive Web Design",
    "Web Performance",
    "Git",
    "GitHub",
    "Figma",
  ],
  sameAs: [
    "https://github.com/YaserHotak2004-cloud",
    "https://www.facebook.com/profile.php?id=61591192395276",
    "https://wa.me/93730942171",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  description:
    "Portfolio of Yaser Mortaza, a front-end developer in Kabul, Afghanistan, building modern websites with React.js, JavaScript, and Tailwind CSS.",
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#person` },
};

const breadcrumb = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

const projectList = {
  "@type": "ItemList",
  name: "Projects by Yaser Mortaza",
  numberOfItems: projects.length,
  itemListElement: projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      name: project.title,
      description: project.description,
      ...(project.liveLink ? { url: project.liveLink } : {}),
      creator: { "@id": `${SITE_URL}/#person` },
    },
  })),
};

export const pages = {
  home: {
    path: "/",
    title: "Yaser Mortaza — Front-End Developer in Kabul, Afghanistan",
    description:
      "Yaser Mortaza is a front-end developer in Kabul, Afghanistan, building fast, responsive websites with React.js, JavaScript, and Tailwind CSS.",
    priority: "1.0",
    changeFrequency: "monthly",
    jsonLd: () => ({
      "@context": "https://schema.org",
      "@graph": [
        website,
        person,
        {
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#profilepage`,
          url: `${SITE_URL}/`,
          name: "Yaser Mortaza — Front-End Developer",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#person` },
          mainEntity: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en",
        },
      ],
    }),
  },
  about: {
    path: "/about",
    title: "About Yaser Mortaza — React Front-End Developer",
    description:
      "Meet Yaser Mortaza, a front-end developer and computer engineering student in Kabul, Afghanistan, skilled in React.js, JavaScript, and Tailwind CSS.",
    priority: "0.8",
    changeFrequency: "monthly",
    jsonLd: () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          "@id": `${SITE_URL}/about#webpage`,
          url: absolute("/about"),
          name: "About Yaser Mortaza — React Front-End Developer",
          description:
            "Background, skills, and experience of Yaser Mortaza, a front-end developer in Kabul, Afghanistan.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en",
        },
        person,
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]),
      ],
    }),
  },
  projects: {
    path: "/projects",
    title: "Projects — React & JavaScript Websites by Yaser Mortaza",
    description:
      "Explore websites and web apps built by Yaser Mortaza with React.js, JavaScript, and Tailwind CSS, including fashion, landing page, and e-commerce projects.",
    priority: "0.8",
    changeFrequency: "weekly",
    jsonLd: () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/projects#webpage`,
          url: absolute("/projects"),
          name: "Projects by Yaser Mortaza",
          description:
            "A collection of responsive websites and web applications built by front-end developer Yaser Mortaza.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@type": "Thing", name: "Front-end web development" },
          mainEntity: projectList,
          inLanguage: "en",
        },
        person,
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]),
      ],
    }),
  },
  contact: {
    path: "/contact",
    title: "Contact Yaser Mortaza — Hire a Front-End Developer",
    description:
      "Contact Yaser Mortaza in Kabul, Afghanistan for freelance front-end development work. Available for React.js, responsive website, and web design projects.",
    priority: "0.7",
    changeFrequency: "yearly",
    jsonLd: () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact#webpage`,
          url: absolute("/contact"),
          name: "Contact Yaser Mortaza",
          description:
            "Contact details for Yaser Mortaza, a front-end developer in Kabul, Afghanistan.",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          mainEntity: { "@id": `${SITE_URL}/#person` },
          inLanguage: "en",
        },
        person,
        breadcrumb([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ],
    }),
  },
  notFound: {
    path: "/404",
    title: "Page Not Found — Yaser Mortaza",
    description:
      "The page you are looking for does not exist. Explore the portfolio, projects, and contact page instead.",
    noindex: true,
    priority: "0",
    changeFrequency: "yearly",
    jsonLd: () => null,
  },
};

export const sitemapPages = Object.values(pages).filter((page) => !page.noindex);
