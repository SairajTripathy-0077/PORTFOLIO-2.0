"use client";

import { createContext, useContext, useState } from "react";
import Navbar from "@/components/Navbar";

// Lives in the root layout so the chosen theme survives page navigation.
const ThemeContext = createContext("dark");
export const useTheme = () => useContext(ThemeContext);

export default function Shell({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState("dark");

  return (
    <ThemeContext.Provider value={theme}>
      <main className={`flex-1 ${theme === "dark" ? "bg-black text-white" : "bg-white text-black"}`}>
        <Navbar theme={theme} setTheme={setTheme} />
        {children}
      </main>
    </ThemeContext.Provider>
  );
}
