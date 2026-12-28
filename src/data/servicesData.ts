export interface ServiceItem {
  id: "chatbots" | "websites" | "mobile" | "automation" | "webapps" | "games";
  title: string;
  description: string;
  deliverables: string[];
  /** A shipped project that shows this service. Only set where the work is real. */
  proof?: { label: string; href: string };
}

export const servicesData: ServiceItem[] = [
  {
    id: "chatbots",
    title: "AI chatbots and assistants",
    description:
      "A chatbot that answers customer questions, collects leads and takes bookings on your website, in your app or on WhatsApp.",
    deliverables: [
      "Answers based on your own documents, products and FAQs",
      "Lead capture and appointment booking",
      "Handover to a person when the bot cannot help",
    ],
  },
  {
    id: "websites",
    title: "Business websites",
    description:
      "A fast, modern website that explains what you do, works on every phone and turns visitors into enquiries.",
    deliverables: [
      "Company sites, landing pages and online stores",
      "Search engine setup: titles, sitemap and page speed",
      "WhatsApp, contact form and booking buttons",
    ],
  },
  {
    id: "mobile",
    title: "Mobile apps",
    description:
      "iOS and Android apps from one codebase in React Native or Flutter, with AI built in if you want it, from first idea to the App Store and Google Play.",
    deliverables: [
      "Login, payments, maps, chat, video calls and notifications",
      "AI features such as assistants and automatic reports",
      "Store submission and updates after launch",
    ],
    proof: { label: "See 10 live apps", href: "/#projects" },
  },
  {
    id: "automation",
    title: "AI integration and automation",
    description:
      "Add AI to the product or process you already have, so your team spends less time on repetitive work.",
    deliverables: [
      "AI writing, summaries and report generation",
      "Connections between your app, database and other tools",
      "Secure cloud functions, so your API keys stay private",
    ],
  },
  {
    id: "webapps",
    title: "Web apps and dashboards",
    description:
      "Customer portals, admin panels and SaaS products in React and Next.js, with a cloud backend that can grow.",
    deliverables: [
      "User accounts, roles and permissions",
      "Live data, charts and exports",
      "Firebase, Supabase or Node.js backend and payments",
    ],
  },
  {
    id: "games",
    title: "Game development",
    description:
      "Casual and multiplayer mobile games with smooth controls, leaderboards and rewards that bring players back.",
    deliverables: [
      "Gameplay, animation and touch controls",
      "Real-time multiplayer and tournaments",
      "Google Play release",
    ],
    proof: { label: "See Tap Wars", href: "/projects/tapwars" },
  },
];
