/**
 * KAWS Academy — editorial content.
 *
 * Everything a non-developer is likely to rewrite lives here.
 * Items marked PLACEHOLDER are intentionally unfinished and must be replaced
 * before launch. Do not add invented names, figures, testimonials, prices,
 * accreditation, or contact details to this file.
 */

export const site = {
  name: "KAWS® Academy",
  shortName: "KAWS",
  founded: 2026,
  tagline:
    "Making Financial Crime Compliance easier. Master AML, KYC & Sanctions with real-world training.",
  description:
    "The leading platform for mastering Financial Crime Compliance. Practical training for future-ready professionals.",
  contact: {
    email: "kawsacademy@gmail.com",
    phone: "+91 9962017206",
    /** tel: links need the number without spaces. */
    phoneHref: "tel:+919962017206",
  },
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
    { label: "Leadership", href: "#founders" },
  ],
  cta: { label: "Join the waitlist", href: "#waitlist" },
};

export const hero = {
  /** Editorial line breaks are authored, not left to the browser. */
  headline: ["Making financial", "crime compliance", "easier."],
  /** A trailing “.” in a line renders as the gold full stop. */
  subhead:
    "Master AML, KYC & Sanctions with real-world training. The leading platform for mastering Financial Crime Compliance: practical training for future-ready professionals.",
  highlights: [
    { value: "100+", label: "Modules" },
    { value: "11", label: "Specializations" },
    { value: "6+", label: "Years expertise" },
  ],
  actions: {
    primary: { label: "Join now", href: "#waitlist" },
    secondary: { label: "Explore courses", href: "#learning" },
  },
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
      heading: "KAWS® Academy",
      body: "Simplifying Financial Crime Compliance through practical learning and real-world insights.",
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
      role: "Founder & CEO",
      body: "Over 6 years of experience in AML, KYC and financial crime operations.",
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
  heading: "Simplifying financial crime compliance.",
  lead: "Through practical learning, real-world insights, and career-focused guidance.",
  mission: {
    heading: "Our mission",
    body: "KAWS® Academy was founded to bridge the critical gap between academic theory and real-world financial crime compliance. In an evolving regulatory landscape, we provide structured, hands-on training that empowers learners to step into global banking roles with confidence.",
  },
  body: [
    "Learning runs in levels, from self-paced courses and micro-modules to a 30-hour live certification. Between them sits a simulation lab where you investigate alerts, draft SARs and map beneficial owners, so the skill is practised, not just read about.",
    "Assessments lead to certificates with unique IDs that anyone can verify. The Career Accelerator helps turn the training into a role, Insights keeps you current on regulation, FATF developments, sanctions and enforcement, and organisations can book the same training for their teams.",
  ],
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
  heading: "Programs & offerings.",
  intro:
    "Seven ways to learn with KAWS® Academy, from your first module to your first role, and training for whole teams.",
  modules: [
    {
      id: "self-paced",
      number: "01",
      title: "FCC Programs",
      description:
        "Structured programs designed to help learners build strong technical and practical skills.",
      topics: ["KYC", "AML", "CDD and EDD", "Sanctions", "Transaction monitoring"],
    },
    {
      id: "simulation-lab",
      number: "02",
      title: "Simulation Lab",
      description:
        "Hands-on learning environment where users can practice real-world scenarios and workflows.",
      topics: [
        "Case studies",
        "Alert investigations",
        "SAR drafting",
        "UBO mapping",
      ],
    },
    {
      id: "career",
      number: "03",
      title: "Career Accelerator",
      description:
        "Focused training to prepare students for careers through projects, guidance, and skill building.",
      topics: [
        "Interview preparation",
        "Resume building",
        "LinkedIn optimisation",
        "Mock interviews",
      ],
    },
    {
      id: "cgkaa",
      number: "04",
      title: "CGKAA (Live Program)",
      description:
        "Interactive live sessions that help learners stay engaged and learn directly in real time.",
      topics: ["30 hours, live", "Instructor-led", "Assessed", "Verifiable certificate"],
    },
    {
      id: "insights",
      number: "05",
      title: "Insights",
      description:
        "Access valuable knowledge, updates, and ideas that support continuous learning and growth.",
      topics: ["Regulation", "FATF developments", "Sanctions", "Enforcement"],
    },
    {
      id: "corporate",
      number: "06",
      title: "Corporate Training",
      description:
        "Professional training solutions designed for teams and organizations to upskill effectively.",
      topics: ["KYC", "AML", "Transaction monitoring", "Sanctions"],
    },
    {
      id: "one-to-one",
      number: "07",
      title: "1:1 Sessions",
      description:
        "Book a private session with a KAWS mentor for personal guidance, doubt clearing and career mentoring at a time that suits you.",
      topics: [
        "Book a 1:1 slot",
        "Personal mentoring",
        "Career guidance",
        "Doubt clearing",
      ],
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
    submit: "Join the waitlist",
  },
  steps: [
    { number: "01", text: "You leave your name and email address." },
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
        { label: "Leadership", href: "#founders" },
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
  legal: "© 2026 KAWS® Academy. All rights reserved.",
  /** Content lives in src/content/legal.ts. Null href renders as plain text. */
  policies: [
    { label: "Privacy Policy", href: "/privacy/" as string | null },
    { label: "Terms of Use", href: "/terms/" as string | null },
  ],
};
