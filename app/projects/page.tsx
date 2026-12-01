import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Live projects by Sairaj Tripathy — StopLoss Intelligence, Aumoha, OMNIPOOL, LokVani AI and more — plus open-source contributions to TermUI, KrishiSetu and Innovision.",
  alternates: { canonical: "/projects" },
};

export default function Page() {
  return <Projects />;
}
