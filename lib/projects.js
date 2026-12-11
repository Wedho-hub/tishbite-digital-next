// Single source for the portfolio project list, shown as short teaser
// cards on Home and full case-study cards on /projects — previously these
// lived as two separately hand-typed arrays that could drift out of sync.
// `tagline` is the short one-liner Home uses; `description` is the longer
// blurb /projects uses (further overridden there for a few projects by
// OPTIMIZED_DESCRIPTIONS). Real, DB-backed projects from the admin panel
// take over on /projects whenever any exist — this is only the fallback.
export const PROJECTS = [
  {
    _id: "fallback-maffy-online",
    title: "Maffy Online",
    tagline: "Corporate HR & recruitment website",
    description:
      "Corporate website designed to improve trust, clarify service offers, and support more inbound HR and recruitment enquiries.",
    image: "/assets/MaffyPic.png",
    link: "https://maffyonline.netlify.app/",
  },
  {
    _id: "fallback-fog-educare",
    title: "FOG Educare",
    tagline: "Early childhood education website",
    description:
      "Education-focused website with a clean user journey to help parents quickly understand services and contact the school.",
    image: "/assets/fogPic.png",
    link: null,
  },
  {
    _id: "fallback-tool-tracking",
    title: "Tool Tracking App",
    tagline: "Full-stack inventory management system",
    description:
      "Operational system for tracking tool movement, reducing losses, and improving accountability in day-to-day workflows.",
    image: "/assets/toolTrackPic.png",
    link: "https://tooltracking.netlify.app/",
  },
  {
    _id: "fallback-church-website",
    title: "Church Website",
    tagline: "Community & ministry web presence",
    description:
      "Community website built to improve communication, event visibility, and online reach beyond physical gatherings.",
    image: "/assets/churchWebPic.png",
    link: "https://inkosiyezasdachurch.netlify.app/",
  },
  {
    _id: "fallback-kupuma",
    title: "Kupuma",
    tagline: "Funeral & repatriation services website",
    description:
      "Funeral and repatriation services website with transparent package pricing and instant WhatsApp/call booking for families.",
    image: "/assets/kupumaPic.png",
    link: "https://kupuma.vercel.app/",
  },
];

export const isFallbackProject = (project) =>
  typeof project?._id === "string" && project._id.startsWith("fallback-");
