"use client";

import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { useTheme } from "@/components/Shell";

type ProjectItem = {
  title: string;
  tag: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
};

const gh = (repo: string) => `https://github.com/SairajTripathy-0077/${repo}`;

// Only repos whose deployed link responded live (checked 2026-12-01).
const projects: ProjectItem[] = [
  {
    title: "StopLoss Intelligence",
    tag: "Hackathon · Codeutsav",
    description:
      "A multi-agent financial risk terminal that turns weather, geopolitical and market signals into evidence-backed hedging recommendations.",
    tech: ["Python", "LangGraph", "Next.js", "TypeScript"],
    github: gh("project-dhanda"),
    live: "https://stoptheloss.vercel.app/",
  },
  {
    title: "Aumoha",
    tag: "Full-stack · PWA",
    description:
      "A full-stack progressive web app with a pet marketplace, SOS rescue requests on a live map, vet care, WebRTC video calls, community features and an admin panel.",
    tech: ["Next.js 16", "TypeScript", "Node.js", "Express", "WebRTC", "Leaflet", "Tailwind CSS"],
    github: "https://github.com/aumoha-app/Aumoha",
    live: "https://www.aumoha.com",
  },
  {
    title: "OMNIPOOL",
    tag: "AI · Full-stack",
    description:
      "Describe your project in plain English — the AI extracts the hardware you need, finds it in your community, and connects you with expert mentors in seconds.",
    tech: ["React 19", "TypeScript", "Tailwind CSS v4", "Three.js", "Node.js", "MongoDB Atlas", "Google Gemini AI"],
    github: gh("OMNIPOOL"),
    live: "https://omnipoolorg.vercel.app",
  },
  {
    title: "Spark Furniture",
    tag: "Client work",
    description:
      "A production e-commerce site for a real furniture business — product browsing, cart management and a seamless checkout.",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    github: gh("Spark-Furniture"),
    live: "https://sparkfurnitures.in",
  },
  {
    title: "LokVani AI",
    tag: "Hackathon",
    description:
      "Voice-first, trust-verified AI for Bharat's farmers and micro-vendors. Speak in Hindi or English; high-stakes answers are routed to a local Kirana verifier before release.",
    tech: ["JavaScript", "Python", "Web Speech API", "LLM"],
    github: gh("LokVani-AI"),
    live: "https://lokvani-ai.vercel.app",
  },
  {
    title: "Stress Load Manager",
    tag: "AI · Real-time",
    description:
      "Pathway-inspired academic workload monitor: live ingestion of assignments and exams, real-time aggregation, and LLM-generated study plans and stress insights.",
    tech: ["JavaScript", "Python", "LLM", "Streaming"],
    github: gh("Stress-Load-Manager"),
    live: "https://student-workload-manager.netlify.app/",
  },
  {
    title: "Inkwell",
    tag: "Backend API",
    description:
      "An API to track your personal library and reading progress, with data aggregation for reading insights, robust CRUD and structured error handling.",
    tech: ["TypeScript", "Node.js", "REST"],
    github: gh("INKWELL"),
    live: "https://inkwell-taupe-seven.vercel.app",
  },
  {
    title: "Otaku Den",
    tag: "Web app",
    description: "Search anime and build a watchlist instantly — no sign-in required.",
    tech: ["JavaScript", "REST API"],
    github: gh("Anime-Watchlist"),
    live: "https://otaku-den.netlify.app/",
  },
  {
    title: "Vaporwave 1.0",
    tag: "Previous portfolio",
    description: "My earlier portfolio, built as a retro vaporwave-styled web OS.",
    tech: ["TypeScript", "Next.js"],
    github: gh("PORTFOLIO"),
    live: "https://sairajtripathy.vercel.app",
  },
];

const collaborations: ProjectItem[] = [
  {
    title: "TermUI",
    tag: "Open source · Contributor",
    description:
      "A TypeScript framework for building terminal apps with JSX, flexbox layout and hooks. I contributed the Menubar widget and the Spinner widget with presets and JSX support.",
    tech: ["TypeScript", "JSX", "CLI"],
    github: "https://github.com/Karanjot786/TermUI",
    live: "https://www.termui.io/",
  },
  {
    title: "KrishiSetu",
    tag: "Open source · Contributor",
    description:
      "A farm-to-consumer traceability platform with QR tracking and multilingual support. I redesigned the landing page and built the shared navigation bar and responsive footer.",
    tech: ["React", "TypeScript", "MongoDB", "Firebase"],
    github: "https://github.com/aditiraj2006/KrishiSetu",
    live: "https://krishisetu-server.onrender.com",
  },
  {
    title: "Innovision Website",
    tag: "Open source · OpenCode NIT Rourkela",
    description:
      "The official website for Innovision, NIT Rourkela's tech fest. I built the celestial 3D hero section, glassmorphic navbar, mobile landing page and the participant details form with a Supabase API.",
    tech: ["Next.js", "TypeScript", "Supabase", "shadcn/ui"],
    github: "https://github.com/OpencodeNIT-R/project-innovation",
    live: "https://project-innovation-five.vercel.app",
  },
  {
    title: "SahiDawa",
    tag: "Open source",
    description:
      "Helps citizens verify medicines, find trusted pharmacies and report suspicious drugs — built for low bandwidth and multilingual access across India.",
    tech: ["TypeScript", "Next.js"],
    github: gh("sahidawa-india"),
    live: "https://sahidawa-india-web.vercel.app",
  },
];

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

const mutedClass = (isDark: boolean) =>
  isDark ? "text-zinc-400 hover:text-white" : "text-gray-500 hover:text-black";

const Card = ({ project, index, isDark }: { project: ProjectItem; index: number; isDark: boolean }) => (
    <div
      className={`group relative flex flex-col justify-between p-6 rounded-lg border transition-all duration-300 ${
        isDark
          ? "border-zinc-800 hover:border-white bg-zinc-950 hover:bg-zinc-900"
          : "border-gray-200 hover:border-black bg-gray-50 hover:bg-white"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <span className="text-5xl font-bebas text-gray-400/40 leading-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-xs font-bebas tracking-widest text-gray-400 uppercase">{project.tag}</span>
        </div>
        <h4 className="text-3xl font-bebas tracking-wider mt-3">{project.title}</h4>
        <p className="text-base font-betania mt-3 leading-relaxed text-gray-400">{project.description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className={`text-xs font-bebas tracking-wider px-3 py-1 rounded-full border ${
                isDark ? "border-zinc-700 text-zinc-300" : "border-gray-300 text-gray-600"
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className={`flex items-center justify-between gap-4 mt-6 pt-4 border-t ${isDark ? "border-zinc-800" : "border-gray-200"}`}>
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-1 text-lg font-bebas tracking-wider transition-colors duration-300 ${
            isDark ? "text-white" : "text-black"
          }`}
        >
          {host(project.live)}
          <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source on GitHub`}
          className={`flex items-center gap-2 text-sm font-bebas tracking-wider transition-colors duration-300 ${mutedClass(isDark)}`}
        >
          <FiGithub size={16} />
          Source
        </a>
      </div>
    </div>
);

const Projects = () => {
  const isDark = useTheme() === "dark";

  return (
    <div className="mt-4 mx-5 min-h-screen pb-20">
      <h1 className="text-4xl md:text-9xl font-bebas">Projects</h1>

      <h2 className="text-lg md:text-2xl mt-6">A selection of things I&apos;ve built, broken, and shipped.</h2>

      <h3 className="text-2xl text-gray-400 mt-8 font-bebas">Featured Work · Live</h3>
      <hr className="w-full mt-1 mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {projects.map((p, i) => (
          <Card key={p.title} project={p} index={i} isDark={isDark} />
        ))}
      </div>

      <h3 className="text-2xl text-gray-400 mt-14 font-bebas">Open-Source Contributions</h3>
      <hr className="w-full mt-1 mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        {collaborations.map((p, i) => (
          <Card key={p.title} project={p} index={projects.length + i} isDark={isDark} />
        ))}
      </div>

      <a
        href="https://github.com/SairajTripathy-0077?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 mt-12 text-2xl font-bebas tracking-wider underline underline-offset-4 transition-colors ${mutedClass(isDark)}`}
      >
        <FiGithub /> More on GitHub
      </a>
    </div>
  );
};

export default Projects;
