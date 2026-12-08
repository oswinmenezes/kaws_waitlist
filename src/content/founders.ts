/**
 * Leadership content, as supplied by KAWS Academy.
 *
 * Saranya E has no photograph yet: her plate stays blank until a real one is
 * supplied. Never substitute a generated face.
 */

export type Founder = {
  id: string;
  name: string;
  role: string;
  /** A real photograph supplied by the person; the plate stays blank without one. */
  photo?: { webp: string; jpg: string; alt: string };
  /** Rendered as a first-person quote when true. */
  quote?: boolean;
  bio: string;
};

export const founders = {
  heading: "Leadership team.",
  intro:
    "KAWS® Academy is led by practitioners from AML, KYC and financial crime operations, who teach the work the way it is done.",
  people: [
    {
      id: "siddarth-shenoy",
      name: "Siddarth Shenoy",
      role: "Founder & CEO",
      photo: {
        webp: "/images/siddarth-shenoy.webp",
        jpg: "/images/siddarth-shenoy.jpg",
        alt: "Siddarth Shenoy, founder and CEO of KAWS Academy, in a navy blazer",
      },
      quote: true,
      bio: "With over 6 years of experience in AML, KYC, and financial crime operations, I’ve seen firsthand the need for practical knowledge. My mission is to simplify these complex domains and open doors for the next generation of compliance professionals.",
    },
    {
      id: "saranya-e",
      name: "Saranya E",
      role: "AML Specialist & Mentor",
      bio: "An AML specialist and dedicated mentor, Saranya translates complex global cases into actionable learning experiences.",
    },
  ] satisfies Founder[],
};
