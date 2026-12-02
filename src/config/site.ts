export const siteConfig = {
  name: "Pallas Technology",
  tagline: "Resilient operations, built on strategy.",
  title: "Pallas Technology — Operations Strategy Consultancy",
  description:
    "Pallas Technology architects resilient operational foundations for engineering organizations. Diagnosing what's broken, designing realistic operating models, and enabling your team to sustain them.",
  locale: "en_US",
  defaultImage: "/og.png",
  email: "hello@pallas-tech.com",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Approach", href: "/approach" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "GitHub", href: "https://github.com/" },
  ],
  effects: {
    reveal: true,
  },
} as const;

export type SiteConfig = typeof siteConfig;