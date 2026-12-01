"use client";

import Link from "next/link";
import { useTheme } from "@/components/Shell";

const skills = [
  { group: "Web", items: ["MERN", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"] },
  { group: "Systems", items: ["C++", "Rust", "Java", "Python"] },
  { group: "AI", items: ["Generative AI", "Google Gemini", "LLM Agents"] },
  { group: "Games & XR", items: ["Unity", "C#", "VR"] },
];

const About = () => {
  const isDark = useTheme() === "dark";
  const chip = isDark ? "border-zinc-700 text-zinc-300" : "border-gray-300 text-gray-600";

  return (
    <div className="mt-4 mx-5 min-h-screen pb-20">
      <h1 className="text-5xl md:text-9xl font-bebas">
        Sairaj Tripathy <span className="text-sm text-gray-400">he/him</span>
      </h1>

      <h2 className="text-xl md:text-2xl mt-6">
        I break concepts down to their logical core and engineer them into clean, production-ready systems.
      </h2>

      <h3 className="text-2xl text-gray-400 mt-5 font-bebas">Bio</h3>
      <hr className="w-full mt-1 mb-3" />
      <p className="text-2xl md:text-3xl font-betania">
        I am a logic-driven creator and software builder passionate about turning complex problems into elegant solutions. My technical focus spans full-stack web development, artificial intelligence, and systems programming. I actively build projects using the MERN stack, Next.js, and Rust, while also exploring Generative AI and indie game development with Unity and VR. As an open-source contributor and hackathon enthusiast, I am dedicated to architecting impactful products and continuously expanding my technical boundaries.
      </p>

      <h3 className="text-2xl text-gray-400 mt-10 font-bebas">Education</h3>
      <hr className="w-full mt-1 mb-3" />
      <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
        <p className="text-2xl md:text-3xl font-betania">B.Tech, Computer Science &amp; Engineering</p>
        <p className="text-xl font-bebas tracking-wider text-gray-400">NIT Rourkela · Class of 2029</p>
      </div>

      <h3 className="text-2xl text-gray-400 mt-10 font-bebas">Toolkit</h3>
      <hr className="w-full mt-1 mb-3" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <p className="text-xl font-bebas tracking-wider">{group}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {items.map((s) => (
                <span key={s} className={`text-xs font-bebas tracking-wider px-3 py-1 rounded-full border ${chip}`}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-6 mt-12 text-2xl font-bebas tracking-wider">
        <Link href="/projects" className="underline underline-offset-4 hover:text-gray-400 transition-colors">
          See my work →
        </Link>
        <Link href="/contact" className="underline underline-offset-4 hover:text-gray-400 transition-colors">
          Get in touch →
        </Link>
      </div>
    </div>
  );
};

export default About;
