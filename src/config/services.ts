export const servicesContent = {
  hero: {
    eyebrow: "Services",
    title: "What we build together.",
    body: "Four engagement models, one methodology. Each designed for a specific stage of your operational maturity journey.",
  },
  services: [
    {
      title: "Diagnostic Deep-Dive",
      subtitle: "1\u20132 weeks \u00b7 \u20ac5k\u2013\u20ac10k",
      description: "Structured interviews, system observation, incident analysis, and team workshops. Delivers a findings report with a clear hypothesis about the 2\u20133 highest-leverage interventions \u2014 no obligation to continue.",
      features: [
        "Stakeholder and team interviews",
        "System observation and workload analysis",
        "Incident archeology and pattern identification",
        "Findings report with strategic options",
      ],
    },
    {
      title: "Operations Strategy & Target Operating Model",
      subtitle: "4\u20138 weeks \u00b7 \u20ac20k\u2013\u20ac40k",
      description: "The core engagement. For IT leaders who need to move from reactive firefighting to stable, predictable operations. Sourcing strategy, partner governance, roadmap, and leadership communication \u2014 integrated into a coherent operating model.",
      features: [
        "Current-state assessment: team topology, workload analysis, bottlenecks",
        "Target operating model: team structure, toolchain, escalation paths, SLOs",
        "Sourcing architecture: build vs. buy vs. partner decisions",
        "Technical architecture advisory (Go, K8s, hybrid cloud/on-prem)",
        "Multi-horizon roadmap with business case",
        "Governance framework and leadership communication",
      ],
    },
    {
      title: "Team Capability Building",
      subtitle: "Part of strategy engagement or standalone \u00b7 \u20ac10k\u2013\u20ac20k",
      description: "Not training. Real capability transfer that survives the engagement. Upskilling needs analysis, coaching for team leads, hiring support, and retention strategy for overloaded teams.",
      features: [
        "Capability needs analysis (what vs. what's asked for)",
        "Technical leadership coaching",
        "Hiring profiles and interview support",
        "Team motivation and retention strategy",
      ],
    },
    {
      title: "Advisory Retainer / Fractional Head of Operations",
      subtitle: "3\u201312 months \u00b7 \u20ac10k\u2013\u20ac25k/mo",
      description: "Part-time strategic leadership for clients who can't justify a full-time Head of Operations. Monthly check-ins, decision support, sourcing governance \u2014 with an explicit exit condition when your team can run without us.",
      features: [
        "Part-time strategic oversight of operations",
        "Sourcing and partner governance",
        "Monthly leadership check-ins",
        "On-call decision support for escalations",
        "Explicit exit condition built in",
      ],
    },
  ],
} as const;

export type ServicesContent = typeof servicesContent;