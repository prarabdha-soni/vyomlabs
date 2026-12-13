// All words on the site live in this file. Edit copy here; layout lives in /components.
// Every placeholder below is marked TODO and listed in PLACEHOLDERS.md.

// TODO: replace with the real contact address.
export const CONTACT_EMAIL = "[CONTACT EMAIL]";
// TODO: replace with the city Vyom Labs is based in.
export const CITY = "[City]";
// The live site address, used for the canonical link, sitemap and social previews.
export const SITE_URL = "https://www.vyom-labs.in";
// TODO: registered company details, shown in the footer.
export const LEGAL_NAME = "[Legal company name]";
export const CIN = "[CIN]";
export const REGISTERED_ADDRESS = "[Registered office address]";
// TODO: company LinkedIn page, e.g. "https://www.linkedin.com/company/your-page". The footer icon appears once this is a full https:// URL.
export const LINKEDIN_URL = "[LINKEDIN URL]";
// TODO: set NEXT_PUBLIC_FORM_ENDPOINT (for example a Formspree form URL) in .env.local and in Vercel.
// Until it is set, the contact section shows the email address instead of the form.
export const FORM_ENDPOINT = (process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "").trim();
// TODO: fill in the `team` entries further down, then set this to true to show the Team section and its nav link.
export const SHOW_TEAM: boolean = false;

export const site = {
  name: "Vyom Labs",
  title: "Vyom Labs — Advancing medicine with data and AI",
  description:
    "Vyom Labs brings together clinical data, AI and partner hospitals to help develop better treatments for metabolic disease.",
  ogImageAlt: "Conceptual illustration of a cell, with its nucleus and mitochondria, releasing small gold particles",
};

// Scientific imagery, all in /public/images/vyom. These are conceptual
// illustrations, not microscopy or validated molecular structures.
const images = {
  heroCell: {
    src: "/images/vyom/hero-cell.webp",
    width: 1672,
    height: 941,
    alt: "Conceptual illustration of a cell, with its nucleus and mitochondria, releasing small gold particles",
  },
  atlas: {
    src: "/images/vyom/vyom-atlas.webp",
    width: 1402,
    height: 1122,
    alt: "Conceptual illustration of a human figure formed from connected data points, linked to a DNA strand, a medical scan, a protein, a chart and a heat map",
  },
  insights: {
    src: "/images/vyom/vyom-insights.webp",
    width: 1402,
    height: 1122,
    alt: "Conceptual illustration of a protein structure with a small molecule bound in its pocket, above a landscape of data points",
  },
  diabetes: {
    src: "/images/vyom/research-diabetes.webp",
    width: 1402,
    height: 1122,
    alt: "Conceptual illustration of a cluster of pancreatic beta cells releasing insulin granules beside a blood vessel",
  },
  fattyLiver: {
    src: "/images/vyom/research-fatty-liver.webp",
    width: 1402,
    height: 1122,
    alt: "Conceptual illustration of liver cells filled with fat droplets",
  },
  muscle: {
    src: "/images/vyom/research-muscle-metabolism.webp",
    width: 1402,
    height: 1122,
    alt: "Conceptual illustration of muscle fibres and their mitochondria",
  },
};

export const nav = {
  homeLabel: "Vyom Labs home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  skipLink: "Skip to content",
  links: [
    { label: "About", href: "#about" },
    { label: "Approach", href: "#approach" },
    { label: "Focus areas", href: "#focus" },
    { label: "Trust", href: "#trust" },
    ...(SHOW_TEAM ? [{ label: "Team", href: "#team" }] : []),
    { label: "Careers", href: "#partner" },
  ],
  cta: { label: "Contact us", href: "#contact" },
};

export const hero = {
  titleLines: ["Advancing medicine", "with data and AI."],
  subline: site.description,
  primaryCta: { label: "Contact us", href: "#contact" },
  secondaryCta: { label: "Our approach", href: "#approach" },
  image: images.heroCell,
};

export const about = {
  eyebrow: "About",
  statement: "Better medicine starts with better evidence.",
  statementMuted:
    "We work with hospitals, researchers and life-science companies to turn real-world clinical data into insight that improves how treatments are developed.",
};

export const why = {
  eyebrow: "Why it matters",
  title: "Medicine is only as good as its data.",
  body: "Many people are underrepresented in the research behind today’s treatments, and diseases like diabetes can look very different from one population to the next. More representative data leads to better care for everyone.",
  stats: [
    {
      value: "101M",
      text: "people in India live with diabetes, and 136 million more have prediabetes.",
      source: "ICMR–INDIAB study · The Lancet Diabetes & Endocrinology, 2023",
    },
    {
      value: "BMI 22",
      text: "in South Asians matches the diabetes rate that white Europeans reach at BMI 30.",
      source: "UK Biobank, University of Glasgow · Diabetes Care, 2014",
    },
    {
      value: "0.8%",
      text: "of participants in genetic association studies were South Asian.",
      source: "GWAS Catalog, as of July 2021",
    },
    {
      value: "1 in 4",
      text: "people on Earth live in South Asia.",
      source: "United Nations population estimates",
    },
  ],
};

export const approach = {
  eyebrow: "Our approach",
  title: "From clinical data to better decisions.",
  body: "Three capabilities, built to work together.",
  cta: { label: "Work with us", href: "#partner" },
  pillars: [
    {
      number: "01",
      icon: "network",
      title: "Real-world data",
      body: "Long-term clinical records from partner hospitals, collected with consent and protected by design.",
      image: images.atlas,
    },
    {
      number: "02",
      icon: "chart",
      title: "AI and analytics",
      body: "Models that turn complex clinical data into clear, reliable insight for research teams.",
      image: images.insights,
    },
    {
      number: "03",
      icon: "monitor",
      title: "Clinical research",
      body: "Studies and trials at partner hospitals, from patient matching to data collection, run to global standards.",
      // Shown as a three-step line under the text; taken from the sentence above.
      steps: ["Patient matching", "Data collection", "Global standards"],
    },
  ] as const,
};

export const focus = {
  eyebrow: "Focus areas",
  title: "Where we focus first.",
  body: "We start with metabolic disease, where better data can make the biggest difference.",
  areas: [
    {
      title: "Diabetes",
      body: "How type 2 diabetes develops and progresses, including in people at a normal weight.",
      image: images.diabetes,
    },
    {
      title: "Liver health",
      body: "Fatty liver disease (MASLD and MASH), from early detection to treatment response.",
      image: images.fattyLiver,
    },
    {
      title: "Muscle and metabolism",
      body: "How metabolic treatments, including new obesity medicines, affect muscle and strength.",
      image: images.muscle,
    },
  ],
};

export const trust = {
  eyebrow: "Trust",
  title: "Responsible by design.",
  body: "Patient data is a privilege. These principles guide everything we do.",
  principles: [
    {
      number: "01",
      title: "Consent first",
      body: "Patients choose to take part, know how their data is used, and can withdraw at any time.",
    },
    {
      number: "02",
      title: "Privacy by design",
      body: "Data is de-identified before analysis and stays within partner hospitals wherever possible.",
    },
    {
      number: "03",
      title: "Security",
      body: "Encryption, strict access controls and audit trails protect every record.",
    },
    {
      number: "04",
      title: "Independent oversight",
      body: "Our studies are reviewed and approved by independent ethics committees.",
    },
  ],
};

export type TeamMember = {
  name: string;
  role: string;
  background: string;
  /** Path under /public, e.g. "/images/team/jane-doe.jpg" (square or 4:5 works best). */
  photo?: string;
  /** Full https:// LinkedIn profile URL. */
  linkedin?: string;
};

export const teamSection = {
  eyebrow: "Team",
  title: "The people behind Vyom Labs.",
  body: "Clinicians, scientists and engineers working together.",
  linkedinLabel: "LinkedIn",
};

// TODO: replace these placeholder entries with real people, then set SHOW_TEAM (top of this file) to true.
export const team: TeamMember[] = [
  { name: "[Full name]", role: "[Role]", background: "[One-line background]", photo: "", linkedin: "" },
  { name: "[Full name]", role: "[Role]", background: "[One-line background]", photo: "", linkedin: "" },
  { name: "[Full name]", role: "[Role]", background: "[One-line background]", photo: "", linkedin: "" },
];

export const partner = {
  eyebrow: "Work with us",
  title: "Let’s build better medicine together.",
  cards: [
    {
      title: "Hospitals and clinicians",
      body: "Join our research network and help shape better care.",
      cta: "Become a partner",
      topic: "Hospital partnership",
    },
    {
      title: "Life-science companies",
      body: "Work with us on real-world evidence, research and clinical studies.",
      cta: "Start a conversation",
      topic: "Research collaboration",
    },
    {
      title: "Careers",
      body: "We’re looking for scientists, clinicians and engineers who want to make an impact.",
      cta: "Get in touch",
      topic: "Careers",
    },
  ],
};

export const contact = {
  eyebrow: "Contact",
  title: "Get in touch.",
  body: "Tell us a little about you and we’ll get back to you shortly.",
  emailLabel: "Email",
  locationLabel: "Location",
  location: `${CITY}, India`,
  fallbackLabel: "Email us",
  form: {
    name: "Name",
    email: "Email",
    organisation: "Organisation (optional)",
    topic: "Topic",
    topicPlaceholder: "Choose a topic",
    topics: ["Hospital partnership", "Research collaboration", "Careers", "Other"],
    message: "Message",
    consentBefore: "I agree to Vyom Labs using these details to respond to my enquiry, as described in the ",
    consentLink: "privacy policy",
    consentAfter: ".",
    submit: "Send message",
    sending: "Sending…",
    honeypot: "Leave this field empty",
    subjectPrefix: "Website enquiry",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      topic: "Please choose a topic.",
      message: "Please enter a message.",
      consent: "Please agree to the privacy policy so we can reply.",
    },
    failure: "Sorry, your message couldn’t be sent. Please try again, or email us at",
    successTitle: "Thank you.",
    successBody: "Your message has been sent. We’ll get back to you shortly.",
  },
};

export const footer = {
  tagline: "Advancing medicine with data and AI.",
  navLabel: "Footer",
  linkedinLabel: "Vyom Labs on LinkedIn",
  cinLabel: "CIN",
  addressLabel: "Registered office",
  legalLinks: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of use", href: "/terms" },
  ],
  copyright: "© 2026 Vyom Labs. All rights reserved.",
  imageNote: "Images on this site are conceptual scientific illustrations, not microscopy or validated molecular structures.",
};

// Legal pages: headings only. The body text must be written with a lawyer.
export const legal = {
  placeholder: "[To be written with a lawyer]",
  privacy: {
    title: "Privacy policy",
    description: "Privacy policy for the Vyom Labs website.",
    sections: [
      "Who we are",
      "Information we collect",
      "How we use your information",
      "Sharing your information",
      "How long we keep your information",
      "How we protect your information",
      "Your rights",
      "Cookies",
      "Changes to this policy",
      "Contact us",
    ],
  },
  terms: {
    title: "Terms of use",
    description: "Terms of use for the Vyom Labs website.",
    sections: [
      "About these terms",
      "Using this website",
      "Intellectual property",
      "Links to other websites",
      "Disclaimer",
      "Limitation of liability",
      "Governing law",
      "Changes to these terms",
      "Contact us",
    ],
  },
};

export function mailtoHref(subject?: string) {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
}
