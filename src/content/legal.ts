/**
 * KAWS Academy — Privacy Policy and Terms of Use.
 *
 * Written for India: the Digital Personal Data Protection Act, 2023 (DPDP Act)
 * and DPDP Rules, 2025, the Information Technology Act, 2000 and its rules,
 * and the CERT-In Directions of 2022. Have a lawyer review it before launch.
 *
 * PLACEHOLDER: every `null` below is a fact only the academy can supply. It
 * renders as a highlighted "to be confirmed" tag so it can't be missed. Do not
 * fill these with guesses.
 *
 * When the policy changes in a way that matters, change `version` (a date).
 * New signups store the version they agreed to.
 */

import { site } from "./site";

export const legal = {
  /** Date of the current text. Stored with each signup as `policyVersion`. */
  version: "2026-12-26",
  updated: "26 December 2026",
  entity: {
    brand: site.name,
    /** PLACEHOLDER: registered legal name (company / LLP / proprietor). */
    legalName: null as string | null,
    /** PLACEHOLDER: registered address in India. */
    address: null as string | null,
  },
  grievanceOfficer: {
    /** PLACEHOLDER: the named person who handles privacy requests. */
    name: null as string | null,
    email: site.contact.email,
  },
  /** PLACEHOLDER: city whose courts have jurisdiction, e.g. where the entity is registered. */
  jurisdictionCity: null as string | null,
};

/** A paragraph, or a list of points. `{tbc:key}` marks a placeholder. */
export type LegalBlock = string | { list: string[] };
export type LegalSection = { id: string; heading: string; body: LegalBlock[] };
export type LegalDocument = {
  slug: "privacy" | "terms";
  title: string;
  intro: string;
  sections: LegalSection[];
};

const contactLine = `Email ${legal.grievanceOfficer.email}`;

export const privacyPolicy: LegalDocument = {
  slug: "privacy",
  title: "Privacy Policy",
  intro:
    "This policy explains what personal data KAWS® Academy collects through this website, why, how it is protected, and the rights you have over it under the Digital Personal Data Protection Act, 2023 and other Indian law. We collect as little as we can: your name and email address, and only to run the waitlist.",
  sections: [
    {
      id: "who-we-are",
      heading: "1. Who we are",
      body: [
        "KAWS® Academy (\"we\", \"us\") is the Data Fiduciary for the personal data described here: we decide why and how it is processed.",
        {
          list: [
            "Legal name: {tbc:legalName}",
            "Registered address: {tbc:address}",
            `Contact: ${site.contact.email}`,
          ],
        },
      ],
    },
    {
      id: "what-we-collect",
      heading: "2. What we collect",
      body: [
        "When you join the waitlist we collect:",
        {
          list: [
            "Your name and email address, which you type in.",
            "A record that you gave consent, the version of this policy you agreed to, and the time you signed up.",
          ],
        },
        "To keep automated spam out, the form uses Google reCAPTCHA Enterprise through Firebase App Check. It looks at technical signals from your browser and device (such as browser type, IP address and how the page is used) to tell people from bots. Google processes these signals under its own terms.",
        "To limit repeated signups, our server uses your IP address to generate a protected identifier. We store this identifier and attempt times separately from your signup. The counter covers the last hour and is marked for deletion after an hour of inactivity.",
        "We do not collect phone numbers, payment details, government IDs, or any sensitive personal data on this website. We do not use advertising or analytics cookies, and we do not track you across other websites.",
      ],
    },
    {
      id: "why",
      heading: "3. Why we use it",
      body: [
        "We use your name and email only to:",
        {
          list: [
            "keep your place on the waitlist and make sure each email is registered once;",
            "write to you when programs and seats open, and about the waitlist itself;",
            "respond to you if you contact us.",
          ],
        },
        "We will not sell, rent or trade your personal data, and we will not use it for any purpose you have not agreed to. If we ever want to use it for something new, we will ask you first.",
      ],
    },
    {
      id: "consent",
      heading: "4. Your consent",
      body: [
        "We process your data on the basis of your consent, given when you tick the consent box and submit the form (Section 6 of the DPDP Act). Consent is free, specific to the purposes above, and you can withdraw it at any time, as easily as you gave it, by emailing us or using the unsubscribe link in any email we send.",
        "Withdrawing consent stops future processing and we will erase your data, but it does not make processing done before the withdrawal unlawful.",
      ],
    },
    {
      id: "children",
      heading: "5. Children",
      body: [
        "The waitlist is for people aged 18 and over. We do not knowingly collect data from anyone under 18, and we do not track, profile or target children. If you believe a child has signed up, contact us and we will delete the record.",
      ],
    },
    {
      id: "sharing",
      heading: "6. Who processes it for us",
      body: [
        "We share your data only with service providers (Data Processors) who help us run the waitlist, under contracts that require them to protect it and use it only on our instructions:",
        {
          list: [
            "Google LLC (Firebase, Cloud Functions and Cloud Firestore) processes signups and stores the waitlist and rate limits.",
            "Google LLC (reCAPTCHA Enterprise, Firebase App Check): spam and abuse protection.",
            "Our website hosting provider: serves this website and may keep standard server logs.",
            "Our email service provider: sends you waitlist updates, when we do.",
          ],
        },
        "These providers may store data on servers outside India. Such transfers are permitted under Section 16 of the DPDP Act, except to countries the Government of India restricts, and we will not transfer data to any restricted country.",
        "We may also disclose data where Indian law requires it, for example to comply with a lawful order of a court, regulator or law-enforcement agency.",
      ],
    },
    {
      id: "security",
      heading: "7. How we protect it",
      body: [
        "We take reasonable security safeguards to prevent personal data breaches, as Section 8 of the DPDP Act requires. They include:",
        {
          list: [
            "Encryption in transit (HTTPS/TLS) and at rest (provided by Google Cloud).",
            "Database rules that block public access to waitlist entries. Our server checks each signup before saving it.",
            "Firebase App Check to verify signup requests and rate limits to reduce spam.",
            "Access to the waitlist limited to authorised academy staff, through accounts protected by two-step verification.",
          ],
        },
        "If a personal data breach happens, we will inform the Data Protection Board of India and every affected person without delay, send the Board a detailed report within 72 hours as the DPDP Rules require, and report cyber-security incidents to CERT-In within 6 hours as its directions require. We will tell you what happened, what it may mean for you, and what we are doing about it.",
      ],
    },
    {
      id: "retention",
      heading: "8. How long we keep it",
      body: [
        "We keep your data only while the waitlist serves its purpose: until the academy's first programs open and for no longer than 12 months after that, unless you enrol (in which case new terms will apply) or ask us to erase it sooner. After that, we delete it.",
        "If you withdraw consent or ask for erasure, we delete your record within 30 days, unless a law requires us to keep it longer.",
        "Security and access logs (which may include IP addresses) are kept for as long as Indian law requires, including the CERT-In Directions, 2022 and the DPDP Rules, 2025, and only to detect, investigate and prevent misuse. They are then deleted.",
      ],
    },
    {
      id: "rights",
      heading: "9. Your rights",
      body: [
        "Under the DPDP Act you have the right to:",
        {
          list: [
            "Access: get a summary of the personal data we hold about you and how we process it (Section 11).",
            "Correction and erasure: have inaccurate data corrected, incomplete data completed, or your data erased (Section 12).",
            "Withdraw consent at any time (Section 6).",
            "Grievance redressal: have a complaint handled by us (Section 13).",
            "Nominate another person to exercise your rights if you die or become unable to (Section 14).",
          ],
        },
        `To use any of these rights, ${contactLine} from the address you signed up with. We may ask you to confirm the request comes from you. We will respond within 30 days.`,
        "You also have duties under Section 15 of the Act: give accurate information, do not impersonate anyone, and do not file false or frivolous complaints.",
      ],
    },
    {
      id: "grievance",
      heading: "10. Grievance Officer",
      body: [
        "If you have a question or complaint about how we handle your data, contact our Grievance Officer:",
        {
          list: [
            "Name: {tbc:grievanceName}",
            `Email: ${legal.grievanceOfficer.email}`,
            "Address: {tbc:address}",
          ],
        },
        "We will acknowledge your complaint promptly and resolve it within 30 days. If you are not satisfied with our response, you may complain to the Data Protection Board of India.",
      ],
    },
    {
      id: "changes",
      heading: "11. Changes to this policy",
      body: [
        "If we change this policy, we will post the new version here with a new date. If the change affects how we use data you have already given us, we will email you and, where the law requires it, ask for your consent again.",
        "You can ask for this policy in English or in any language listed in the Eighth Schedule to the Constitution of India (Section 5(3) of the DPDP Act) by emailing us.",
      ],
    },
    {
      id: "law",
      heading: "12. Governing law",
      body: [
        "This policy is governed by the laws of India, including the Digital Personal Data Protection Act, 2023, the Digital Personal Data Protection Rules, 2025, and the Information Technology Act, 2000 and the rules made under it.",
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  slug: "terms",
  title: "Terms of Use",
  intro:
    "These terms govern your use of this website and the KAWS® Academy waitlist. By using the website or joining the waitlist, you agree to them. If you do not agree, please do not use the website.",
  sections: [
    {
      id: "about",
      heading: "1. About these terms",
      body: [
        "This website is operated by KAWS® Academy ({tbc:legalName}, {tbc:address}). These terms are an electronic record under the Information Technology Act, 2000 and do not need a physical or digital signature.",
      ],
    },
    {
      id: "eligibility",
      heading: "2. Who can join",
      body: [
        "You must be 18 or older and able to enter a binding contract under the Indian Contract Act, 1872 to join the waitlist.",
      ],
    },
    {
      id: "waitlist",
      heading: "3. The waitlist",
      body: [
        {
          list: [
            "Joining the waitlist is free and creates no obligation on you to enrol or pay.",
            "It is a way to hear from us first. It does not guarantee a seat, a price, a start date or any particular program.",
            "Each email address can be registered once.",
            "Programs, prices, schedules and enrolment terms will be published separately when seats open, and will apply only if you choose to enrol.",
            "We may change, pause or close the waitlist at any time.",
          ],
        },
      ],
    },
    {
      id: "your-info",
      heading: "4. Your information",
      body: [
        "Give your own, accurate name and email address. Do not sign up anyone else without their permission, and do not impersonate any person. How we handle your data is explained in our Privacy Policy, which forms part of these terms.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "5. Acceptable use",
      body: [
        "You must not:",
        {
          list: [
            "use bots, scripts or other automated means to submit the form or access the website;",
            "try to gain unauthorised access to, probe, or interfere with the website, its database or the systems behind it;",
            "upload or submit anything unlawful, harmful, defamatory, or containing malware;",
            "copy, scrape or reproduce the website's content for commercial use without our written permission;",
            "use the website in any way that breaks Indian law, including the Information Technology Act, 2000.",
          ],
        },
        "Unauthorised access to computer systems is an offence under Sections 43 and 66 of the Information Technology Act, 2000. We may block access, remove entries, and report misuse to the authorities.",
      ],
    },
    {
      id: "ip",
      heading: "6. Intellectual property",
      body: [
        "KAWS® is a registered trademark. The website's text, design, logos, graphics and course descriptions belong to KAWS® Academy or its licensors and are protected by Indian copyright and trademark law. You may view and share links to the website for personal, non-commercial use. Any other use needs our written permission.",
      ],
    },
    {
      id: "information",
      heading: "7. Information on the website",
      body: [
        "Content on this website describes our planned programs and is for general information only. It is not legal, regulatory, financial or career advice, and it may change before programs launch. Completing a program does not guarantee employment or any particular outcome.",
      ],
    },
    {
      id: "liability",
      heading: "8. Disclaimer and liability",
      body: [
        "The website is provided \"as is\" and \"as available\". We work to keep it accurate, secure and available, but we do not promise that it will always be uninterrupted or error-free.",
        "To the extent Indian law allows, KAWS® Academy is not liable for any indirect or consequential loss arising from your use of the website or the waitlist. Nothing in these terms limits any liability that cannot be limited by law, or your rights as a consumer under the Consumer Protection Act, 2019.",
      ],
    },
    {
      id: "links",
      heading: "9. Third-party services",
      body: [
        "The website uses services from third parties (such as Google for spam protection) and may link to other sites. We are not responsible for their content or practices, which are governed by their own terms.",
      ],
    },
    {
      id: "changes",
      heading: "10. Changes",
      body: [
        "We may update these terms. The new version will be posted here with a new date, and applies from then on. If you keep using the website after a change, you accept the updated terms.",
      ],
    },
    {
      id: "law",
      heading: "11. Governing law and disputes",
      body: [
        "These terms are governed by the laws of India. Disputes will be subject to the exclusive jurisdiction of the courts at {tbc:jurisdictionCity}. Before going to court, please contact us so we can try to resolve the issue in good faith.",
      ],
    },
    {
      id: "contact",
      heading: "12. Contact and grievances",
      body: [
        `For questions about these terms, or to raise a grievance, ${contactLine}. Our Grievance Officer is {tbc:grievanceName}. We will respond within 30 days.`,
      ],
    },
  ],
};

/** Values for the `{tbc:key}` placeholders. Null renders as "to be confirmed". */
export const placeholders: Record<string, string | null> = {
  legalName: legal.entity.legalName,
  address: legal.entity.address,
  grievanceName: legal.grievanceOfficer.name,
  jurisdictionCity: legal.jurisdictionCity,
};
