/**
 * Founder content.
 *
 * Only Siddarth Shenoy is confirmed. The two co-founders' names, portraits,
 * backgrounds, and achievements are deliberately unknown. Leave these as
 * clearly marked placeholders until each founder supplies their own details
 * and a real photograph. Never substitute generated faces or invented bios.
 */

export type Founder = {
  id: string;
  /** Null means the founder has not supplied a name yet. */
  name: string | null;
  role: string;
  monogram: string;
  /** A real photograph supplied by the founder; the monogram shows without one. */
  photo?: { webp: string; jpg: string; alt: string };
  bio: string;
  tags: string[];
  /** "confirmed" gets a full editorial plate; "placeholder" gets a waiting plate. */
  status: "confirmed" | "placeholder";
};

export const founders = {
  heading: "The people behind the register.",
  intro:
    "KAWS Academy is founded by Siddarth Shenoy and two co-founders. The co-founders’ profiles and portraits are being prepared for launch.",
  people: [
    {
      id: "siddarth-shenoy",
      name: "Siddarth Shenoy",
      role: "Founder & Instructor",
      monogram: "SS",
      photo: {
        webp: "/images/siddarth-shenoy.webp",
        jpg: "/images/siddarth-shenoy.jpg",
        alt: "Siddarth Shenoy, founder of KAWS Academy, in a navy blazer",
      },
      bio: "A financial-crime compliance instructor and the founder of KAWS Academy. He holds the Globally Certified Financial Crime Compliance Investigator and International KYC Specialist (IKYCA) credentials, and has taught compliance and sold courses to working professionals.",
      tags: ["FCC Investigator", "IKYCA KYC", "Instructor"],
      status: "confirmed",
    },
    {
      id: "co-founder-01",
      name: null,
      role: "Co-founder",
      monogram: "C1",
      bio: "Profile and portrait to be published with the founding cohort.",
      tags: ["Profile forthcoming"],
      status: "placeholder",
    },
    {
      id: "co-founder-02",
      name: null,
      role: "Co-founder",
      monogram: "C2",
      bio: "Profile and portrait to be published with the founding cohort.",
      tags: ["Profile forthcoming"],
      status: "placeholder",
    },
  ] satisfies Founder[],
};
