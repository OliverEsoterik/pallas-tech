export const servicesContent = {
  hero: {
    eyebrow: "Services",
    title: "Strategic advisory for the most demanding operational environments.",
    body: "Practice areas spanning the full lifecycle of operational architecture — from M&A diligence to platform strategy to regulatory compliance. Each engagement is grounded in production reality and strategic methodology.",
  },
  practices: [
    {
      number: "01",
      title: "M&A, Transactions & Carve-Outs",
      description:
        "Technology-focused support for private equity, corporate development, and post-acquisition integration. We assess technical risk, design separation architectures, and build integration roadmaps — without selling you an implementation team.",
      services: [
        {
          title: "Technology & Infrastructure Due Diligence",
          description:
            "Red-flag and full due diligence for acquisition targets. Data room review, stakeholder interviews, CAPEX/OPEX risk assessment, 100-day integration plan.",
        },
        {
          title: "IT Carve-Out & Separation Blueprint",
          description:
            "Separation architecture design, TSA scope definition, transition sequencing, and critical risk register for entities being divested or spun off.",
        },
        {
          title: "Post-Merger Integration Synergy Audit",
          description:
            "Consolidation roadmap for infrastructure, cloud, tooling, and licensing across merged entities. Quantified savings potential with dependency mapping.",
        },
      ],
      engagement: "Starting point: Diagnostic Deep-Dive (1–2 weeks)",
    },
    {
      number: "02",
      title: "IT Financial Management & FinOps",
      description:
        "Rigorous cost transparency and sourcing strategy for IT leaders under fiscal pressure. We quantify where the money goes, identify structural inefficiencies, and build the business case for change — from cloud optimization to vendor consolidation.",
      services: [
        {
          title: "Total Cost of Ownership Analysis",
          description:
            "Full cost decomposition across cloud, on-premises, edge, and licensing. Identifies cost drivers, hidden spend, and Quick-Win savings opportunities.",
        },
        {
          title: "Make-or-Buy & Outsourcing Assessment",
          description:
            "Data-driven evaluation framework for build vs. buy vs. partner decisions. Includes business case, risk assessment, and transition roadmap for each decision.",
        },
        {
          title: "Managed Service Provider & Contract Audit",
          description:
            "SLA compliance analysis, service delivery gap assessment, and negotiation leverage identification for contract renewals or retendering.",
        },
        {
          title: "Cloud & License Optimization (FinOps)",
          description:
            "Rightsizing analysis, license portfolio cleanup, architectural optimization levers — without performance degradation.",
        },
      ],
      engagement: "Starting point: Cost Diagnostic (2–3 weeks)",
    },
    {
      number: "03",
      title: "Operating Model & Organizational Design",
      description:
        "For IT organizations that have outgrown their current operating model. We design team topologies, governance structures, and operational processes that scale — aligning technical delivery with business objectives.",
      services: [
        {
          title: "Target Operating Model Design",
          description:
            "Team structure, skill profiles, sourcing architecture, governance rhythms, escalation paths, and SLO frameworks. Designed for your specific constraints.",
        },
        {
          title: "ITSM & Process Maturity Assessment",
          description:
            "Incident archeology, bottleneck analysis, on-call structure redesign, and automation opportunity identification. Moves teams from reactive firefighting to stable operations.",
        },
        {
          title: "Platform Engineering Readiness",
          description:
            "Developer experience assessment, deployment pipeline analysis, and capability roadmap for internal developer platforms. Includes business case for standardization investment.",
        },
      ],
      engagement: "Starting point: Strategy Engagement (4–8 weeks)",
    },
    {
      number: "04",
      title: "Architecture, Cloud & Infrastructure Strategy",
      description:
        "Objective technical advisory for major infrastructure decisions. We evaluate options without vendor bias, build decision matrices grounded in workload reality, and design gradual transformation roadmaps that respect operational continuity.",
      services: [
        {
          title: "Cloud vs. On-Premises / Datacenter Strategy",
          description:
            "Per-workload placement analysis with 3-year investment plan. Cloud migration, repatriation, or hybrid — driven by data, not vendor preference.",
        },
        {
          title: "Modernization & Kubernetes Readiness",
          description:
            "Technical debt assessment, infrastructure-as-code review, team capability audit. Incremental, low-risk transformation roadmap.",
        },
        {
          title: "Observability & Monitoring Architecture",
          description:
            "Current tool landscape audit, target architecture design, and consolidation roadmap for end-to-end observability.",
        },
      ],
      engagement: "Starting point: Strategy Diagnostic (2–3 weeks)",
    },
    {
      number: "05",
      title: "Risk, Resilience & Compliance",
      description:
        "Infrastructure-focused risk assessment for regulated environments. We identify single points of failure, Ransomware exposure, and regulatory gaps — with prioritized remediation plans that respect operational reality.",
      services: [
        {
          title: "Business Continuity & Backup Resilience Audit",
          description:
            "Backup architecture review, RTO/RPO validation, restore test protocol assessment, and ransomware exposure mapping. Delivers prioritized hardening plan.",
        },
        {
          title: "NIS2 / DORA / ISO 27001 Gap Assessment",
          description:
            "Infrastructure-centric regulatory readiness assessment. Prioritized remediation roadmap with cost estimates for achieving compliance.",
        },
      ],
      engagement: "Starting point: Diagnostic Deep-Dive (1–2 weeks)",
    },
  ],
  approach: {
    heading: "How any engagement works.",
    description:
      "Every practice area follows the same delivery approach. The scope varies, the structure does not.",
    phases: [
      {
        number: "01",
        title: "Diagnose",
        description:
          "Structured interviews, system observation, data analysis. We identify the 2\u20133 highest-leverage interventions before we propose any solution.",
      },
      {
        number: "02",
        title: "Design",
        description:
          "Target operating model, roadmap, sourcing architecture, governance framework. Concrete artifacts you can execute against, not slide decks.",
      },
      {
        number: "03",
        title: "Govern",
        description:
          "Strategic oversight during implementation. Govern external partners, review architectural decisions, provide decision support to leadership. We ensure the design is executed with integrity and the team builds the capability to sustain it.",
      },
      {
        number: "04",
        title: "Step Back",
        description:
          "Reduce to a structured check-in cadence. You own the operations. Independence is built into the engagement model from day one.",
      },
    ],
    cta: "Every engagement starts with a conversation. No pitch, no deck \u2014 just a discussion about what is breaking and whether we can help.",
    link: {
      href: "/approach",
      label: "Read the Pallas Method \u2192",
    },
  },
  principle: {
    heading: "How we are different.",
    body: "We do not staff projects. We do not mark up subcontractors. We do not sell multi-year transformation programmes. Every engagement has an exit condition: your team running the operating model without us. That is how we know it worked.",
  },
} as const;

export type ServicesContent = typeof servicesContent;