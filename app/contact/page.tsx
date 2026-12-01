import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sairaj Tripathy for projects, collaborations, internships or hackathons.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <Contact />;
}
