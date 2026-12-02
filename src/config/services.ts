export const servicesContent = {
  hero: {
    eyebrow: "Services",
    title: "You're an IT leader. I've seen your situation before.",
    body: "Four common profiles. See which one fits — no diagnosis required on your end.",
  },
  profiles: [
    {
      id: "overwhelmed-ops",
      icon: "FI",
      title: "The Overwhelmed Ops Director",
      subtitle: "Team drowning, can't hire fast enough, platform held together by tape",
      pain: "Your team is fighting fires instead of building. Every deployment is anxious. Incident count is up, headcount is frozen, and leadership doesn't understand why a 'simple' platform upgrade takes six months.",
      offerings: [
        {
          title: "Target Operating Model",
          description: "Team topology, sourcing architecture, escalation paths, SLOs — designed for your actual constraints.",
        },
        {
          title: "ITSM & Process Maturity",
          description: "Incident archeology, bottleneck mapping, on-call structure redesign. Find out why things keep breaking.",
        },
        {
          title: "Team Capability Building",
          description: "Not training. Coaching for your leads, hiring support, retention strategy for overloaded teams.",
        },
        {
          title: "Fractional Head of Operations",
          description: "Strategic oversight while you hire. On-call decision support, governance, an exit condition built in.",
        },
      ],
      entryPoint: {
        label: "Start with a Diagnostic Deep-Dive",
        detail: "1–2 weeks · €5k–€10k",
        description: "Structured interviews, incident analysis, team workshops. You get a findings report with the 2–3 highest-leverage interventions — no obligation to continue.",
      },
    },
    {
      id: "cost-squeezed",
      icon: "CO",
      title: "The Cost-Squeezed IT Leader",
      subtitle: "Cloud bill climbing, procurement under scrutiny, vendor contracts up for renewal",
      pain: "Leadership is asking hard questions about IT spend. Your cloud bill grew 40% this year. Vendor contracts are renewing soon and you're not sure you're getting fair terms. You need actionable data, not another benchmarking report.",
      offerings: [
        {
          title: "IT Total Cost of Ownership Analysis",
          description: "Full cost breakdown across cloud, data centers, edge, and licenses. Identifies Quick-Win savings and structural inefficiencies.",
        },
        {
          title: "Make-or-Buy & Outsourcing Assessment",
          description: "Data-driven matrix: what to keep in-house, what to outsource, what to renegotiate. Includes business case for each decision.",
        },
        {
          title: "MSP & Contract Audit",
          description: "SLA compliance review, service delivery gap analysis, concrete leverage for renegotiation or retender.",
        },
        {
          title: "Cloud & License Optimization (FinOps)",
          description: "Rightsizing, license cleanup, architectural levers that cut cost without cutting performance.",
        },
      ],
      entryPoint: {
        label: "Start with a Cost Diagnostic",
        detail: "2–3 weeks · €7k–€15k",
        description: "Cloud billing data + contract review + stakeholder interviews. You get a quantified savings roadmap with prioritized Quick Wins.",
      },
    },
    {
      id: "pe-integration",
      icon: "PE",
      title: "The PE-Backed Integration Lead",
      subtitle: "Post-acquisition, need to integrate without breaking production",
      pain: "The deal closed. Now you need to merge IT systems, separate shared services, or migrate workloads — without dropping the ball on operations. Hidden costs, unknown technical debt, and integration complexity keep you up at night.",
      offerings: [
        {
          title: "Technology & Infrastructure Due Diligence",
          description: "Red-flag and full due diligence: data room review, stakeholder interviews, CAPEX/OPEX risk assessment, 100-day plan for purchase price negotiation.",
        },
        {
          title: "IT Carve-Out & Separation Blueprint",
          description: "Entflechtungs-architektur, TSA definition, critical risk register. Designed for speed without operational collapse.",
        },
        {
          title: "Post-Merger Integration Synergy Audit",
          description: "Consolidation roadmap for infrastructure, cloud, tools — with quantified savings potential and dependency mapping.",
        },
      ],
      entryPoint: {
        label: "Start with a Due Diligence Sprint",
        detail: "1–3 weeks · €8k–€20k",
        description: "Accelerated assessment aligned to your closing timeline. Delivers a findings report with risk quantification and integration roadmap.",
      },
    },
    {
      id: "cto-big-bet",
      icon: "CT",
      title: "The CTO Before a Big Bet",
      subtitle: "Cloud migration, K8s adoption, datacenter exit — need a second opinion on the plan",
      pain: "You have a major infrastructure decision ahead. The vendors all have opinions. Your team has preferences. But the decision is yours and the consequences are multi-year. You need someone who can evaluate the options objectively — without selling you a implementation team.",
      offerings: [
        {
          title: "Cloud vs. On-Premises / Datacenter Strategy",
          description: "Per-workload decision matrix (cloud migration vs. repatriation vs. hybrid) with 3-year investment plan and risk assessment.",
        },
        {
          title: "Modernization & Kubernetes Readiness",
          description: "Technical debt assessment, IaC review, team capability audit. Gradual, low-risk transformation roadmap.",
        },
        {
          title: "Observability & Monitoring Architecture",
          description: "Current tool landscape audit, target architecture for end-to-end observability, consolidation recommendations.",
        },
        {
          title: "NIS2 / DORA / ISO 27001 Gap Assessment",
          description: "Infrastructure-focused regulatory readiness report with prioritized remediation roadmap and cost estimates.",
        },
      ],
      entryPoint: {
        label: "Start with a Strategy Diagnostic",
        detail: "2–3 weeks · €8k–€15k",
        description: "Architecture review, workload analysis, stakeholder interviews. You get an objective decision matrix and a recommendation — no vendor bias, no implementation team to sell you.",
      },
    },
  ],
  howWeWork: {
    heading: "How any engagement works.",
    body: "No matter which profile fits, the method is the same: diagnose first, design second, enable third, step back. Every engagement has an exit condition — the goal is your independence.",
    principle: "No delivery. No body shop. No vendor lock-in. You keep architectural control. We provide the clarity, the governance, and the operating system to make stability sustainable.",
    link: {
      href: "/approach",
      label: "Read the full Pallas Method →",
    },
  },
} as const;

export type ServicesContent = typeof servicesContent;