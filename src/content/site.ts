/**
 * KAWS Academy — editorial content.
 *
 * Everything a non-developer is likely to rewrite lives here.
 * Items marked PLACEHOLDER are intentionally unfinished and must be replaced
 * before launch. Do not add invented names, figures, testimonials, prices,
 * accreditation, or contact details to this file.
 */

export const site = {
  name: "KAWS Academy",
  shortName: "KAWS",
  founded: 2026,
  tagline: "A financial crime compliance academy, built around practice.",
  description:
    "A financial crime compliance academy: self-paced courses, a simulation lab, the CGKAA live certification and career support.",
  /**
   * logo.png is the supplied full lockup. The mark files are the K-shield
   * cropped from it (light = white K for navy backgrounds); favicons in
   * public/logo are generated from the same crop.
   */
  logo: {
    full: "/logo/logo.png",
    mark: "/logo/logo-mark.png",
    markLight: "/logo/logo-mark-light.png",
  },
};

export const nav = {
  links: [
    { label: "Academy", href: "#academy" },
    { label: "Programs", href: "#learning" },
    { label: "Why KAWS", href: "#why" },
    { label: "Founders", href: "#founders" },
  ],
  cta: { label: "Join the waitlist", href: "#waitlist" },
};

export const hero = {
  /** Editorial line breaks are authored, not left to the browser. */
  headline: ["Learn financial", "crime compliance", "by doing it."],
  /** A trailing “.” in a line renders as the gold full stop. */
  subhead:
    "Self-paced courses in KYC, AML and sanctions, a simulation lab for alert investigations and SAR drafting, a live certification, and career support to help you land the role.",
  ticker: [
    "KYC",
    "AML",
    "CDD and EDD",
    "Sanctions",
    "Transaction monitoring",
    "SAR drafting",
    "UBO mapping",
  ],
};

export type BookPage =
  | { kind: "title"; heading: string; body: string }
  | { kind: "text"; heading: string; body: string[] }
  | { kind: "list"; heading: string; items: string[]; numbered?: boolean; after?: string }
  | { kind: "person"; heading: string; name: string; role: string; body: string };

/**
 * The hero book. Pages are read in pairs as open spreads, so keep an even
 * count. Every line here restates facts already on the page (about, syllabus,
 * founders); do not add learner numbers or outcomes until they are verified.
 */
export const heroBook = {
  label: "Inside KAWS Academy",
  pages: [
    {
      kind: "title",
      heading: "KAWS Academy",
      body: "Learning, practice, certification and careers in financial crime compliance.",
    },
    {
      kind: "text",
      heading: "What we do",
      body: [
        "We train people for financial crime compliance work, from first principles to job-ready practice.",
        "Courses, simulations, certification and career support, in one place.",
      ],
    },
    {
      kind: "list",
      heading: "Self-paced programs",
      numbered: true,
      items: ["KYC, CDD and EDD", "Anti-money laundering", "Sanctions", "Transaction monitoring"],
    },
    {
      kind: "list",
      heading: "Simulation Lab",
      items: [
        "Investigate alerts",
        "Draft SARs",
        "Map beneficial owners (UBO)",
        "Work through case studies",
      ],
    },
    {
      kind: "text",
      heading: "CGKAA, live",
      body: [
        "Certified Global KYC AML Analyst: a 30-hour, instructor-led program.",
        "Assessed, with a certificate whose unique ID anyone can verify.",
      ],
    },
    {
      kind: "list",
      heading: "Career Accelerator",
      items: ["Interview preparation", "Resume building", "LinkedIn optimisation", "Mock interviews"],
    },
    {
      kind: "person",
      heading: "Your instructor",
      name: "Siddarth Shenoy",
      role: "Founder, GCFCI and IKYCA",
      body: "A financial crime compliance practitioner who has taught compliance to working professionals.",
    },
    {
      kind: "text",
      heading: "For teams, too",
      body: [
        "Custom KYC, AML, transaction monitoring and sanctions training for organisations.",
      ],
    },
  ] satisfies BookPage[],
};

export const about = {
  heading: "A financial crime compliance academy, built around practice.",
  lead: "KAWS Academy trains the people who keep the record straight: the analyst reviewing an alert, the investigator tracing an owner, the student preparing for a first role.",
  body: [
    "Learning runs in levels, from self-paced courses and micro-modules to a 30-hour live certification. Between them sits a simulation lab where you investigate alerts, draft SARs and map beneficial owners, so the skill is practised, not just read about.",
    "Assessments lead to certificates with unique IDs that anyone can verify. The Career Accelerator helps turn the training into a role, Insights keeps you current on regulation, FATF developments, sanctions and enforcement, and organisations can book the same training for their teams.",
  ],
  definition: {
    term: "KAWS Academy",
    meaning:
      "A financial crime compliance academy: learning, practical simulations, professional certification and career development, in one place.",
  },
  beliefs: [
    "The work is a craft.",
    "Access should not depend on an employer's budget.",
    "Judgment is the qualification.",
  ],
};

export type LearningModule = {
  id: string;
  number: string;
  title: string;
  description: string;
  /** What the program covers, as described by KAWS (see PRODUCT.md). */
  topics: string[];
};

export const learning = {
  heading: "Six ways in to the work.",
  intro:
    "KAWS Academy is built on six programs, from the first module to the first interview.",
  modules: [
    {
      id: "self-paced",
      number: "01",
      title: "Self-paced FCC programs",
      description:
        "Online courses, micro-modules and certifications you take at your own pace, around a full-time job.",
      topics: ["KYC", "AML", "CDD and EDD", "Sanctions", "Transaction monitoring"],
    },
    {
      id: "simulation-lab",
      number: "02",
      title: "Simulation Lab",
      description:
        "Practise on realistic cases before you meet them on the job.",
      topics: [
        "Case studies",
        "Alert investigations",
        "SAR drafting",
        "UBO mapping",
      ],
    },
    {
      id: "cgkaa",
      number: "03",
      title: "CGKAA live program",
      description:
        "Certified Global KYC AML Analyst: a 30-hour, instructor-led program.",
      topics: ["30 hours, live", "Instructor-led", "Assessed", "Verifiable certificate"],
    },
    {
      id: "certification",
      number: "04",
      title: "Certification and verification",
      description:
        "Assessments and automated certificates, each with a unique ID that anyone can verify publicly.",
      topics: [
        "Assessments",
        "Automated certificates",
        "Unique certificate IDs",
        "Public verification",
      ],
    },
    {
      id: "career",
      number: "05",
      title: "Career Accelerator",
      description: "Support for turning the training into a role.",
      topics: [
        "Interview preparation",
        "Resume building",
        "LinkedIn optimisation",
        "Mock interviews",
      ],
    },
    {
      id: "corporate",
      number: "06",
      title: "Corporate training",
      description: "Customised training for compliance teams in organisations.",
      topics: ["KYC", "AML", "Transaction monitoring", "Sanctions"],
    },
  ] satisfies LearningModule[],
  careers: {
    heading: "Where the work leads",
    roles: [
      "Anti-Money Laundering Specialist",
      "Risk Analyst",
      "Financial Investigator",
    ],
  },
};

export const why = {
  heading: "Built for the way this work is actually learned.",
  lead: "Compliance training is often priced for corporate budgets, built for a checkbox, or out of date by the time it ships. KAWS Academy is the alternative: practice on realistic cases, a practitioner's point of view, and a price that does not assume an employer is paying.",
  pillars: [
    {
      title: "Practice, not just theory",
      body: "The Simulation Lab puts alerts, SARs and ownership structures in front of you before the job does.",
    },
    {
      title: "Learn your way",
      body: "Self-paced courses and micro-modules around a full-time job, or the 30-hour live CGKAA program with an instructor.",
    },
    {
      title: "Proof that travels",
      body: "Every certificate carries a unique ID that employers can verify publicly, and the Career Accelerator helps you put it to work.",
    },
  ],
  pull: "Compliance is a craft. It should be taught like one.",
};

export const waitlist = {
  heading: "Put your name in the founding register.",
  body: "The first KAWS Academy programs are being prepared. Leave your details and we will write when seats open.",
  form: {
    nameLabel: "Full name",
    namePlaceholder: "Your name",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    phoneLabel: "Phone number",
    phonePlaceholder: "+91 98765 43210",
    submit: "Join the waitlist",
  },
  steps: [
    { number: "01", text: "You leave your name, email and phone number." },
    { number: "02", text: "We write when the first cohort opens." },
    { number: "03", text: "You choose the program that fits." },
  ],
  success: {
    heading: "You're on the register.",
    body: "We'll write when the founding cohort opens.",
  },
  duplicate: {
    heading: "You're already on the register.",
    body: "This email is already listed. We'll write when the first seats are ready.",
  },
  error: {
    heading: "That didn't go through.",
    body: "Check your connection and try again.",
  },
};

export const footer = {
  columns: [
    {
      title: "Academy",
      links: [
        { label: "The academy", href: "#academy" },
        { label: "Programs", href: "#learning" },
        { label: "Why KAWS", href: "#why" },
        { label: "Founders", href: "#founders" },
      ],
    },
    {
      title: "Admissions",
      links: [
        { label: "Join the waitlist", href: "#waitlist" },
        { label: "Founding cohort 2026", href: "#waitlist" },
      ],
    },
  ],
  /** PLACEHOLDER: add real URLs when the accounts exist. Null renders as text. */
  socials: [
    { label: "LinkedIn", url: null as string | null },
    { label: "Instagram", url: null as string | null },
    { label: "YouTube", url: null as string | null },
  ],
  legal: "© 2026 KAWS Academy. All rights reserved.",
};
