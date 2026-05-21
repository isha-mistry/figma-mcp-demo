export const navItems = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

export const tickerItems = [
  "3,000+ records cleaned in a single CRM audit",
  "CRM systems rebuilt and adopted within weeks",
  "B2B SaaS teams use us to fix pipeline visibility",
] as const;

export const hero = {
  eyebrow: "Revenue Operations for B2B Teams",
  titleLines: ["Your CRM has all the data", "Your pipeline should reflect it."],
  description:
    "We audit, fix, and rebuild CRM systems so your pipeline, reporting, and revenue actually line up. Most teams move from messy data to a usable system in 2–3 weeks. Delivered using AI-assisted workflows for faster builds, fewer errors, and cleaner systems from day one.",
  primaryCta: "Get Your CRM Audit Plan",
  secondaryCta: "View Services",
} as const;

export const situation = {
  eyebrow: "The Situation",
  lead:
    "Most B2B companies already have the tools. The data exists. The workflows exist.",
  paragraphs: [
    `And every quarter still starts with the same question: why isn't the pipeline converting?`,
    "The CRM has thousands of contacts, many duplicated or outdated. Marketing runs campaigns on lists nobody trusts. Sales tracks deals outside the CRM because it feels unreliable.",
  ],
  highlight: "This is a CRM and systems problem. And systems problems can be fixed.",
} as const;

export const proofQuote = `"Our reporting is actually usable now."` as const;

export const metrics = [
  {
    value: "84%",
    label: "Improvement in CRM data quality after audit",
    emphasis: "brand-red" as const,
    bg: "white" as const,
  },
  {
    value: "3 weeks",
    label: "Time to a usable CRM system",
    emphasis: "yellow" as const,
    bg: "black" as const,
  },
  {
    value: "2.4x",
    label: "Increase in CRM adoption",
    emphasis: "yellow" as const,
    bg: "black" as const,
  },
] as const;

export const servicesIntro = {
  eyebrow: "What We Do",
  title: "Three services. Built to fix what is actually broken.",
  subtitle:
    "Every engagement is scoped to your current system. If you are unsure where to start, the audit shows you exactly what needs fixing.",
} as const;

export const serviceCards = [
  {
    id: "01",
    title: "CRM Audit & Cleanup",
    description:
      "We audit your CRM data, workflows, and pipeline structure to identify what is broken, redundant, or misleading.",
    bullets: ["Health scorecard", "Deduplication report", "Workflow audit", "30/60/90 day roadmap"],
    cta: "See What's Broken",
    variant: "dark" as const,
  },
  {
    id: "02",
    title: "CRM Implementation",
    description:
      "We design and implement CRM systems that your team actually uses, including pipeline setup, automation, and reporting.",
    bullets: ["Pipeline and lifecycle setup", "CRM migration", "Workflow automation", "Team training & SOPs"],
    cta: "Fix My CRM Setup",
    variant: "light" as const,
  },
  {
    id: "03",
    title: "Marketing Automation",
    description:
      "We build the automation layer that connects marketing activity to pipeline and closed revenue.",
    bullets: ["Lead scoring", "Nurture sequences", "Attribution tracking", "Campaign dashboards"],
    cta: "Improve My Funnel",
    variant: "light" as const,
  },
] as const;

export const aiExecution = {
  eyebrow: "Execution",
  title: "Built with AI. Delivered for real teams.",
  paragraphs: [
    "Most CRM implementations fail because they are built for demos, not for daily use.",
    "We use AI-assisted workflows across every stage of delivery to reduce manual overhead, catch errors early, and speed up execution.",
  ],
  outcome: "The result is a system your team can use immediately.",
  grid: [
    "Faster audits with structured data analysis",
    "Cleaner implementations with fewer iterations",
    "Automations tested against real usage",
    "Documentation generated alongside the build",
  ],
} as const;

export const processIntro = {
  eyebrow: "How It Works",
  titleLines: ["Four steps.", "Clear from day one."],
  subtitle: "Scope, timeline, and deliverables are defined before any work begins.",
} as const;

export const processSteps = [
  { id: "01", title: "Discovery", description: "One focused call to understand your system and gaps." },
  { id: "02", title: "Diagnosis", description: "Full CRM audit and documentation before changes." },
  { id: "03", title: "Build", description: "Implementation delivered in usable phases." },
  { id: "04", title: "Handoff", description: "Documentation, SOPs, and training included." },
] as const;

export const audienceIntro = {
  eyebrow: "Who This Is For",
  title: "Best fit for teams that have outgrown their CRM setup.",
} as const;

export const audienceItems = [
  {
    title: "B2B SaaS Companies",
    description: "Teams with an existing CRM that no longer reflects reality.",
  },
  {
    title: "Founders & Sales Leaders",
    description: "Running revenue without clear pipeline visibility.",
  },
  {
    title: "Marketing Teams",
    description: "Driving campaigns without clear attribution.",
  },
] as const;

export const testimonialsIntro = {
  eyebrow: "What Clients Say",
  title: "Results that show up in the system.",
} as const;

export const testimonials = [
  {
    quote:
      "We had no idea what was in our HubSpot. Within a week, we had a clear view of what was broken. Reporting finally made sense.",
    author: "- CRM Audit Client",
    tone: "dark" as const,
  },
  {
    quote:
      "Our CRM was not trusted, so nobody used it. Closed Loop rebuilt everything. Now the team actually logs in.",
    author: "- CRM Implementation Client",
    tone: "light" as const,
  },
  {
    quote:
      "We went from generic campaigns to proper segmentation and attribution. Within 90 days, we could see what was driving revenue.",
    author: "- Marketing Automation Client",
    tone: "light" as const,
  },
] as const;

export const faqIntro = {
  eyebrow: "FAQs",
  titleLines: ["Common questions before", "starting."],
} as const;

export const faqItems = [
  {
    question: "Why does my CRM not match revenue?",
    answer: "Because data, workflows, and lifecycle stages are misaligned.",
  },
  {
    question: "How long does an audit take?",
    answer: "Most audits are completed within one to two weeks depending on system complexity.",
  },
  {
    question: "Which CRMs do you support?",
    answer: "We work across major B2B CRMs including HubSpot, Salesforce, Pipedrive, and custom stacks.",
  },
  {
    question: "Do you provide training?",
    answer: "Yes—training, SOPs, and handoff documentation are included with implementation work.",
  },
] as const;

export const ctaBanner = {
  eyebrow: "Get Started",
  titleLines: ["Start with the audit. See what is actually", "happening in your CRM."],
  subtitle:
    "One call. We review your system, identify what is broken, and outline exactly what it will take to fix it. No retainer required to start.",
  primaryCta: "Book a Discovery Call",
  secondaryCta: "See Our Work",
} as const;

export const footer = {
  tagline: "Revenue operations that actually close.",
  links: ["LinkedIn", "Upwork", "Email"] as const,
} as const;
