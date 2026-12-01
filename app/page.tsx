import type { Metadata } from "next";
import About from "@/components/About";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Structured data so Google can show a person card for name searches.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  jobTitle: "Full-stack Developer",
  alumniOf: { "@type": "CollegeOrUniversity", name: "National Institute of Technology Rourkela" },
  knowsAbout: ["Full-stack development", "Next.js", "MERN", "Rust", "Generative AI", "Unity", "Game development"],
  sameAs: ["https://github.com/SairajTripathy-0077", "https://linkedin.com/in/sairaj-tripathy"],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <About />
    </>
  );
}
