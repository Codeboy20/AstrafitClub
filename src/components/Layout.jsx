import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function Layout() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "dark";
    }

    const savedTheme = window.localStorage.getItem("astrafit-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }

    return "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("astrafit-theme", theme);
  }, [theme]);

  return (
    <div className="app-shell relative min-h-screen overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="orb left-[-8rem] top-20 h-80 w-80 bg-[var(--accent)]" />
        <div className="orb right-[-10rem] top-[35vh] h-[24rem] w-[24rem] bg-white/18" />
        <div className="orb bottom-[-8rem] left-1/3 h-64 w-64 bg-[var(--accent-soft)]" />
      </div>

      <Navbar
        theme={theme}
        toggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />

      <main className="relative z-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
