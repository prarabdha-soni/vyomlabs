// All words on the site live in this file. Edit copy here; layout lives in /components.

// TODO: replace with the real contact address before launch.
export const CONTACT_EMAIL = "[CONTACT EMAIL]";
// TODO: replace with the city Vyom is based in.
export const CITY = "[City]";
// Production URL, used for the canonical link, sitemap and social previews.
// Update this if the site moves to a custom domain.
export const SITE_URL = "https://vyomlabs.vercel.app";

export const site = {
  name: "Vyom",
  title: "Vyom — Patient data and trials for South Asian metabolic health",
  description:
    "Vyom is building a consented, long-term record of South Asian metabolic health and turning it into insights and faster trials for the companies making medicines for diabetes, fatty liver and muscle loss.",
  ogImageAlt: "Illustrative render of a small-molecule drug scaffold",
};

export const nav = {
  homeLabel: "Vyom home",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  skipLink: "Skip to content",
  links: [
    { label: "Science", href: "#science" },
    { label: "Platform", href: "#platform" },
    { label: "Focus areas", href: "#focus" },
    { label: "Data & trust", href: "#data" },
    { label: "Careers", href: "#partner" },
  ],
  cta: { label: "Partner with us", href: "#partner" },
};

export const hero = {
  eyebrow: "Patient data & trial platform · India",
  titleLines: ["Medicine’s missing", "quarter of humanity."],
  primaryCta: { label: "Partner with us", href: "#partner" },
  secondaryCta: { label: "Explore the science", href: "#science" },
  image: {
    src: "/images/hero-molecule",
    width: 1800,
    height: 1350,
    alt: "Illustrative render of a small-molecule drug scaffold",
  },
  missionLabel: "Our mission",
  mission: "Vyom is building a consented, long-term record of South Asian metabolic health",
  missionMuted:
    "and turning it into insights and faster trials for the companies making medicines for diabetes, fatty liver and muscle loss.",
};

export const problem = {
  eyebrow: "The problem",
  title: "Diabetes looks different in South Asian bodies.",
  body: "South Asians tend to develop type 2 diabetes younger and at a lower body weight, with less muscle and more liver fat. Yet they are barely present in the data that today’s medicines are built on.",
  image: {
    src: "/images/islet",
    width: 1600,
    height: 1200,
    alt: "Illustrative render of a pancreatic islet, a cluster of insulin-producing cells",
  },
  caption: "Pancreatic islet, the cluster of cells that makes insulin · illustrative render",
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

export const platform = {
  eyebrow: "Our platform",
  title: "One platform: patients, data and trials.",
  body: "Hospitals contribute consented data, our AI turns it into answers, and drug companies use those answers to design better medicines and run faster trials.",
  cta: { label: "Work with us", href: "#partner" },
  products: [
    {
      number: "01",
      icon: "network",
      name: "Vyom Atlas",
      tag: "Patient data network",
      body: "Consented records from partner hospitals in India — lab results, liver scans, genetics and outcomes — followed over years.",
      meta: "Labs · Imaging · Genetics · Outcomes",
    },
    {
      number: "02",
      icon: "chart",
      name: "Vyom Insights",
      tag: "AI on real patients",
      body: "Models that find what drives disease in South Asian patients, and real-world studies showing how existing medicines work in them.",
      meta: "Real-world evidence · Targets · Subgroups",
    },
    {
      number: "03",
      icon: "monitor",
      name: "Vyom Trials",
      tag: "Trial network",
      body: "Faster studies at partner hospitals: matching the right patients, running trial sites and collecting data to global standards.",
      meta: "Patient matching · Site network · Phase 2–3",
    },
  ] as const,
};

export const focus = {
  eyebrow: "Focus areas",
  title: "Where we’re starting.",
  body: "Three areas where South Asian patients differ most, and where drug companies most need better data.",
  image: {
    src: "/images/liver-cells",
    width: 2400,
    height: 800,
    alt: "Illustrative render of liver cells storing droplets of fat",
  },
  caption: "Liver cells storing fat · illustrative render",
  columns: ["Area", "What we measure", "What partners get", "Status"],
  rows: [
    {
      area: "Lean type 2 diabetes",
      organ: "Pancreas · beta cells",
      measure: "Insulin secretion, blood sugar and body composition, followed over years.",
      partners: "Patient subgroups and drug-response data for people with diabetes at a normal weight.",
      status: "Pilot planned",
    },
    {
      area: "Fatty liver (MASLD / MASH)",
      organ: "Liver · fat and inflammation",
      measure: "Liver fat and stiffness scans, liver enzymes and outcomes.",
      partners: "Trial-ready patient groups, including lean patients with fatty liver.",
      status: "Pilot planned",
    },
    {
      area: "Muscle and metabolism",
      organ: "Muscle · strength and mass",
      measure: "Muscle mass and grip strength, including during weight-loss treatment.",
      partners: "Muscle-loss data for the new generation of obesity medicines.",
      status: "Pilot planned",
    },
  ],
};

export const data = {
  eyebrow: "Data & trust",
  title: "Patient trust is the foundation.",
  body: "The Atlas only works if patients and hospitals trust it. These rules come before any model or molecule.",
  principles: [
    {
      number: "01",
      title: "Consent first",
      body: "Patients choose to join, see how their data is used and can withdraw at any time, in line with India’s Digital Personal Data Protection Act, 2023.",
    },
    {
      number: "02",
      title: "Data stays in the hospital",
      body: "Models travel to the data. Identifiable records never leave the partner hospital.",
    },
    {
      number: "03",
      title: "Independent review",
      body: "Every study is approved by a registered ethics committee before it begins.",
    },
  ],
  image: {
    src: "/images/helix",
    width: 2400,
    height: 900,
    alt: "Illustrative render of a DNA double helix inside a cloud of data points",
  },
  caption: "Genome and patient data · illustrative render",
};

export const partner = {
  eyebrow: "Work with us",
  title: "Build it with us.",
  body: "We are bringing on our first partners: hospitals for the Atlas, drug companies for studies and trials, and people to build the platform.",
  cards: [
    {
      audience: "Hospitals & clinicians",
      title: "Join the Atlas network",
      body: "Run studies with your patients, with governance and control of the data staying with your hospital.",
      cta: "Become a partner site",
      subject: "Hospital partnership",
    },
    {
      audience: "Pharma & biotech",
      title: "Get South Asian insights",
      body: "Real-world studies, patient subgroups and trial recruitment for diabetes, fatty liver and obesity programmes.",
      cta: "Start a study",
      subject: "Study enquiry",
    },
    {
      audience: "Scientists & engineers",
      title: "Help build Vyom",
      body: "Data scientists, clinicians and engineers who want to build medicine’s missing dataset.",
      cta: "See open roles",
      subject: "Careers",
    },
  ],
};

export const footer = {
  tagline: "The patient data and trial platform for South Asian metabolic health.",
  links: [
    { label: "Science", href: "#science" },
    { label: "Platform", href: "#platform" },
    { label: "Focus areas", href: "#focus" },
    { label: "Careers", href: "#partner" },
  ],
  company: "Vyom",
  location: `${CITY}, India`,
  copyright: "© 2026 Vyom",
  note: "Figures on this page are illustrative renders.",
};

export function mailto(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
