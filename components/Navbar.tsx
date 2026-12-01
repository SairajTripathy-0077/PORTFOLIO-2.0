"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMoon, FiSun } from "react-icons/fi";

type NavbarProps = {
  theme: string;
  setTheme: (value: string) => void;
};

const links = [
  { href: "/", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const Navbar = ({ theme, setTheme }: NavbarProps) => {
  const isDark = theme === "dark";
  const pathname = usePathname();

  return (
    <nav
      className={`sticky top-0 z-50 border-b backdrop-blur-md ${
        isDark ? "bg-black/70 text-mist-100 border-zinc-800" : "bg-mist-100/70 text-black border-gray-300"
      }`}
    >
      <div className="flex mx-3 px-2 py-3 items-center justify-between gap-4">
        <Link href="/" aria-label="Home" className="font-bebas text-3xl leading-none tracking-wider">
          ST<span className="text-gray-400">.</span>
        </Link>

        <div className="flex items-center gap-x-5 md:gap-x-8">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`group relative font-bebas text-xl md:text-2xl tracking-wider transition-colors duration-300 ${
                  active ? "" : isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-black"
                }`}
              >
                {label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-px w-full origin-left bg-current transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}

          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className={`cursor-pointer grid place-items-center w-9 h-9 rounded-full border transition-all duration-300 hover:rotate-45 ${
              isDark ? "border-zinc-700 hover:border-white" : "border-gray-300 hover:border-black"
            }`}
          >
            {isDark ? <FiSun /> : <FiMoon />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
