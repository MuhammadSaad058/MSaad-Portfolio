import { projectsData, ProjectItem } from "@/data/projectsData";
import { servicesData } from "@/data/servicesData";

/** The only place the public address is set. Canonical tags, link previews, sitemap and robots.txt all use it. */
export const SITE_URL = "https://m-saad-portfolio-six.vercel.app";
/** Update when page content changes in a meaningful way. Written to sitemap.xml. */
export const LAST_MODIFIED = "2026-12-28";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export interface PageSeo {
  title: string;
  description: string;
  canonical?: string;
  robots: string;
  ogType: string;
  image: string;
  imageAlt: string;
  jsonLd: object[];
}

const INDEXABLE = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/** Cuts at a word boundary so search snippets do not end mid-word. */
const clip = (text: string, max = 155) =>
  text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[,;:.\s]+$/, "")}…`;

const isGame = (p: ProjectItem) => p.id === "tapwars";

const projectKind = (p: ProjectItem) => {
  const framework = p.techStack.includes("Flutter") ? "Flutter" : "React Native";
  return `${framework} ${isGame(p) ? "Mobile Game" : "App"}`;
};

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Muhammad Saad",
  givenName: "Muhammad",
  familyName: "Saad",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/ProfilePic.webp`,
  jobTitle: "Full-Stack Developer",
  description:
    "Full-stack developer for mobile apps, business websites, web apps, AI chatbots and games.",
  email: "mailto:msaadi252gb@gmail.com",
  telephone: "+923346664252",
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  sameAs: ["https://www.linkedin.com/in/muhammad-saad-5b2486204", "https://github.com/MuhammadSaad058"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "COMSATS University Islamabad" },
  worksFor: { "@type": "Organization", name: "Mubbits" },
  makesOffer: servicesData.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.title, description: s.description },
  })),
  knowsAbout: [
    "AI Chatbot Development",
    "AI Integration",
    "Website Development",
    "Full-Stack Development",
    "Mobile App Development",
    "React.js",
    "Next.js",
    "React Native",
    "Flutter",
    "TypeScript",
    "Firebase",
    "Supabase",
    "Agora WebRTC",
    "Game Development",
    "Unity",
  ],
};

const appSchema = (p: ProjectItem) => ({
  "@type": isGame(p) ? ["VideoGame", "MobileApplication"] : "MobileApplication",
  "@id": `${SITE_URL}/projects/${p.id}#app`,
  name: p.title,
  description: p.summary,
  url: `${SITE_URL}/projects/${p.id}`,
  image: `${SITE_URL}${p.fullImage}`,
  applicationCategory: isGame(p) ? "GameApplication" : "MobileApplication",
  operatingSystem: { appStore: "iOS", googlePlay: "Android", both: "iOS, Android", production: "iOS, Android" }[
    p.liveStoreType
  ],
  sameAs: [p.appStoreUrl, p.playStoreUrl, p.webUrl].filter(Boolean),
});

const homeSeo: PageSeo = {
  title: "Full-Stack Developer | Apps, Websites & AI Solutions | Muhammad Saad",
  description:
    "Hire full-stack developer Muhammad Saad for mobile apps, websites, AI solutions or games. See 10 live apps, services and pricing, and chat directly on WhatsApp.",
  canonical: `${SITE_URL}/`,
  robots: INDEXABLE,
  ogType: "profile",
  image: `${SITE_URL}/og/home.jpg`,
  imageAlt: "Muhammad Saad, full-stack developer",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@graph": [
        person,
        {
          "@type": "WebSite",
          "@id": WEBSITE_ID,
          url: `${SITE_URL}/`,
          name: "Muhammad Saad",
          alternateName: "Muhammad Saad Portfolio",
          publisher: { "@id": PERSON_ID },
          inLanguage: "en",
        },
        {
          "@type": "ProfilePage",
          "@id": `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: "Muhammad Saad | Full-Stack Developer",
          dateModified: LAST_MODIFIED,
          isPartOf: { "@id": WEBSITE_ID },
          mainEntity: { "@id": PERSON_ID },
        },
        {
          "@type": "ItemList",
          name: "Mobile apps by Muhammad Saad",
          itemListElement: projectsData.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: `${SITE_URL}/projects/${p.id}`,
          })),
        },
      ],
    },
  ],
};

const projectSeo = (p: ProjectItem): PageSeo => {
  const url = `${SITE_URL}/projects/${p.id}`;
  return {
    title: `${p.title}: ${projectKind(p)} Case Study | Muhammad Saad`,
    description: clip(p.summary),
    canonical: url,
    robots: INDEXABLE,
    ogType: "article",
    image: `${SITE_URL}/og/${p.id}.jpg`,
    imageAlt: p.imageAlt,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Muhammad Saad", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: p.title, item: url },
            ],
          },
          {
            "@type": "WebPage",
            "@id": url,
            url,
            name: `${p.title} case study`,
            description: p.summary,
            dateModified: LAST_MODIFIED,
            isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, url: `${SITE_URL}/`, name: "Muhammad Saad" },
            author: { "@type": "Person", "@id": PERSON_ID, name: "Muhammad Saad", url: `${SITE_URL}/` },
            about: { "@id": `${url}#app` },
          },
          appSchema(p),
        ],
      },
    ],
  };
};

const notFoundSeo: PageSeo = {
  title: "Page not found | Muhammad Saad",
  description: "This page does not exist.",
  robots: "noindex, follow",
  ogType: "website",
  image: `${SITE_URL}/og/home.jpg`,
  imageAlt: "Muhammad Saad",
  jsonLd: [],
};

export const routes = ["/", ...projectsData.map((p) => `/projects/${p.id}`)];

export const getSeo = (pathname: string): PageSeo => {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return homeSeo;
  const project = projectsData.find((p) => `/projects/${p.id}` === path);
  return project ? projectSeo(project) : notFoundSeo;
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Head tags for one page, used by the prerender step. */
export const renderHead = (pathname: string) => {
  const seo = getSeo(pathname);
  const meta = (attr: "name" | "property", key: string, value: string) =>
    `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`;
  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    meta("name", "description", seo.description),
    meta("name", "robots", seo.robots),
    seo.canonical && `<link rel="canonical" href="${seo.canonical}" />`,
    meta("property", "og:site_name", "Muhammad Saad"),
    meta("property", "og:type", seo.ogType),
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
    seo.canonical && meta("property", "og:url", seo.canonical),
    meta("property", "og:image", seo.image),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", seo.imageAlt),
    meta("property", "og:locale", "en_US"),
    meta("name", "twitter:card", "summary_large_image"),
    ...seo.jsonLd.map(
      (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`
    ),
  ]
    .filter(Boolean)
    .join("\n  ");
};

export const renderSitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => `  <url>\n    <loc>${getSeo(route).canonical}</loc>\n    <lastmod>${LAST_MODIFIED}</lastmod>\n  </url>`)
  .join("\n")}
</urlset>
`;

export const renderRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
