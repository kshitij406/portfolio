import type { Metadata } from "next";
import { LINKS, RECOGNITION } from "@/data/content";

export const SITE = "https://kshitijj.me";
export const PERSON_ID = `${SITE}/#person`;

/** Title, description, canonical URL and share card for one page. */
export function pageMeta({
  path,
  title,
  description,
  image = "/og.jpg",
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Kshitij Jha", type: "website", locale: "en_GB", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Whole sentences up to about 160 characters, which is what a search result shows. */
export function summary(text: string, max = 160) {
  let out = "";
  for (const s of text.split(/(?<=[.?!])\s+/)) {
    if (out && out.length + s.length + 1 > max) break;
    out = out ? `${out} ${s}` : s;
  }
  return out;
}

export const PERSON = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Kshitij Jha",
  url: SITE,
  image: `${SITE}/portrait.jpg`,
  jobTitle: "Software developer",
  description:
    "Computer Science student at the University of Kent and co-founder of Black Reef, a software studio in Mauritius. Looking for a 12-month software engineering placement in the UK from July 2027.",
  address: { "@type": "PostalAddress", addressLocality: "Canterbury", addressRegion: "Kent", addressCountry: "GB" },
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Kent", url: "https://www.kent.ac.uk" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Middlesex University Mauritius" },
  worksFor: {
    "@type": "Organization",
    name: "Black Reef",
    url: "https://www.teamblackreef.com",
    address: { "@type": "PostalAddress", addressCountry: "MU" },
  },
  knowsLanguage: ["en", "hi", "mai"],
  knowsAbout: ["Python", "Java", "SQL", "Software engineering", "Databases", "Web development", "Mobile apps", "AI agents"],
  award: RECOGNITION.filter((r) => r.result !== "Certificate").map((r) => `${r.result}, ${r.title}`),
  sameAs: LINKS.filter((l) => l.label !== "Black Reef").map((l) => l.href),
};

export const WEBSITE = {
  "@type": "WebSite",
  name: "Kshitij Jha",
  url: SITE,
  inLanguage: "en-GB",
  publisher: { "@id": PERSON_ID },
};
