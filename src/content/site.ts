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
  tagline: "A working academy for financial-crime compliance.",
  description:
    "A new school for financial-crime compliance. Focused, self-paced video courses in KYC, AML, and financial investigation.",
  /** PLACEHOLDER: drop the supplied logo file in /public and set this path. */
  logoImage: null as string | null,
};

export const nav = {
  cta: { label: "Join the waitlist", href: "#waitlist" },
};

export const hero = {
  eyebrow: "Founding cohort",
  issue: "2026",
  /** Editorial line breaks are authored, not left to the browser. */
  headline: ["Learn to follow", "the money."],
  /** A trailing “.” in a line renders as the gold full stop. */
  subhead:
    "Focused video courses in KYC, AML, and financial investigation. Practitioner-led, self-paced, and priced for the person paying their own way.",
  note: "Built for analysts, investigators, and students",
  register: {
    eyebrow: "Founding register",
    serial: "No. 001",
    founderName: "Siddarth Shenoy",
    stamp: "Waitlist open",
    /** Founder credentials are the only proof the hero may carry; the full
     * credential names live in PRODUCT.md and the Founders section. */
    rows: [
      { label: "Founder", value: "Siddarth Shenoy" },
      { label: "Credentials", value: "GCFCI · IKYCA" },
      { label: "Format", value: "Video, self-paced" },
      { label: "Subjects", value: "KYC · AML · Investigation" },
      { label: "Cohort", value: "Founding, 2026" },
    ],
  },
  specimen: {
    eyebrow: "Founding register",
    serial: "No. 001",
    rows: [
      { label: "Format", value: "Video, self-paced" },
      { label: "Status", value: "Waitlist open" },
      { label: "Cohort", value: "Founding, 2026" },
    ],
    footer: "Siddarth Shenoy / Founder",
    stamp: "Waitlist open",
  },
  ticker: [
    "KYC",
    "Anti-money laundering",
    "Financial investigation",
    "Risk",
    "Due diligence",
    "Compliance",
  ],
};

export const about = {
  heading: "A working academy for financial-crime compliance.",
  lead: "KAWS Academy is a new school for the people who keep the record straight: the analyst reviewing an alert, the investigator tracing an entity, the student preparing for a first role.",
  body: [
    "The teaching is practical and focused. Recorded lessons cover the core of the work, from knowing a customer to following evidence across an account. Study fits around a full-time job, and the price is set for an individual rather than a corporate training budget.",
    "It is designed for people already in the field and for those trying to enter it. The register is deliberately small while the first cohort is built.",
  ],
  definition: {
    term: "KAWS Academy",
    meaning:
      "Practical training for the people who do the work — built around real cases, clear judgment, and skills you can use on the job.",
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
  /** Indicative topics: standard domain territory, not a final syllabus promise. */
  topics: string[];
};

export const learning = {
  heading: "The working syllabus.",
  intro:
    "The founding curriculum covers the core of financial-crime compliance in four subjects.",
  modules: [
    {
      id: "kyc",
      number: "01",
      title: "Know your customer",
      description:
        "Identity, ownership, and the ongoing work of knowing who you are doing business with.",
      topics: [
        "Customer and entity identity",
        "Beneficial ownership",
        "Risk rating",
        "Ongoing review",
      ],
    },
    {
      id: "aml",
      number: "02",
      title: "Anti-money laundering",
      description:
        "How illicit money moves, the controls built to catch it, and the reporting that follows.",
      topics: [
        "Placement, layering, integration",
        "Transaction monitoring",
        "Suspicious activity reporting",
        "Control design",
      ],
    },
    {
      id: "investigation",
      number: "03",
      title: "Financial investigation",
      description:
        "Following evidence across accounts, entities, and transactions to build a case that holds.",
      topics: [
        "Evidence mapping",
        "Entity and account tracing",
        "Transaction analysis",
        "Case file review",
      ],
    },
    {
      id: "risk",
      number: "04",
      title: "Risk and judgment",
      description:
        "Reading exposure, prioritising alerts, and documenting decisions so they survive review.",
      topics: [
        "Exposure assessment",
        "Alert triage",
        "Decision records",
        "Audit readiness",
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
  lead: "Compliance training is often priced for corporate budgets, built for a checkbox, or out of date by the time it ships. KAWS Academy is the alternative: focused courses, a practitioner's point of view, and a price that does not assume an employer is paying.",
  pillars: [
    {
      title: "Your pace",
      body: "Recorded lessons that fit around shift work and a full-time job. Start where you are and return when you can.",
    },
    {
      title: "The work, not the brochure",
      body: "Teaching built around the questions that come up in real compliance roles: who is this customer, where did the money come from, what does the evidence show.",
    },
    {
      title: "Access by design",
      body: "A course fee, not a corporate training contract. The point is to make serious compliance education possible for individuals.",
    },
  ],
  pull: "Compliance is a craft. It should be taught like one.",
};

export const waitlist = {
  heading: "Put your name in the founding register.",
  body: "The first KAWS Academy cohort is being prepared. Leave your details and we will write once, when seats are ready.",
  form: {
    nameLabel: "Full name",
    namePlaceholder: "Your name",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    submit: "Join the waitlist",
  },
  steps: [
    { number: "01", text: "You leave your name and email." },
    { number: "02", text: "We write when the first cohort opens." },
    { number: "03", text: "You decide if it is for you." },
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
        { label: "Learning", href: "#learning" },
        { label: "Founders", href: "#founders" },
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
