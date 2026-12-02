export const approachContent = {
  hero: {
    eyebrow: "The Pallas Method",
    title: "An engineering framework for operational architecture.",
    body: "Five phases. No delivery. The goal is your independence.",
  },
  intro: {
    heading: "Why a method?",
    body: "The Pallas Method is an engineering framework for operational architecture. It replaces the conventional consulting lifecycle \u2014 assess, recommend, exit \u2014 with a structured, phase-gated approach designed to produce measurable outcomes and durable capability transfer. Each phase has a defined input, a concrete output, and a clear go/no-go decision before proceeding. Diagnosis precedes design. Design precedes execution. Execution precedes independence.",
  },
  phases: [
    {
      number: "01",
      title: "Ask",
      timeframe: "Week 1",
      description: "Structured interviews with stakeholders, team members, and adjacent teams. System observation. Data gathering \u2014 incidents, cycle times, work-in-progress, deployment frequency.",
      output: "Problem map, constraint inventory",
    },
    {
      number: "02",
      title: "Analyze",
      timeframe: "Weeks 2\u20133",
      description: "Map the current operating model. Identify the 2\u20133 interventions that will have the highest leverage. Not a laundry list \u2014 a hypothesis, tested against data from the Ask phase.",
      output: "Findings report, strategic options",
    },
    {
      number: "03",
      title: "Design",
      timeframe: "Weeks 3\u20135",
      description: "Target operating model, roadmap, team topology, sourcing strategy. Designed for the specific constraints of your environment \u2014 your team size, your technology stack, your regulatory context, your budget reality.",
      output: "Operating model document, transition roadmap",
    },
    {
      number: "04",
      title: "Govern",
      timeframe: "Weeks 5\u201312",
      description: "Strategic oversight during implementation. Govern external partners, review architectural and operational decisions, provide decision support to leadership. We do not manage the work \u2014 we ensure the design is executed with integrity and the team builds the capability to sustain it.",
      output: "Implementation governance \u2014 strategic alignment and quality assurance",
    },
    {
      number: "05",
      title: "Step Back",
      timeframe: "Ongoing",
      description: "Reduce engagement to a structured check-in cadence \u2014 monthly or quarterly. You own the operations. Independence is not an afterthought; it is the design constraint from day one.",
      output: "Your team, independently running the operating model",
    },
  ],
  principle: {
    heading: "Every engagement has an exit condition.",
    body: "Independence is not an afterthought. It is built into the engagement model from day one. When we step back, your team runs the operating model without us. That is the only outcome that matters.",
  },
} as const;

export type ApproachContent = typeof approachContent;