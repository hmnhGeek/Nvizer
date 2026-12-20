import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";

const root = document.documentElement;

// index.html sets the first theme; this follows the system until the reader picks one
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => root.classList.contains("dark"));

  useEffect(() => {
    root.classList.toggle("dark", isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = isDark ? "#151417" : "#ffffff";
  }, [isDark]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const follow = (e) => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch (err) {}
      setIsDark(e.matches);
    };
    query.addEventListener("change", follow);
    return () => query.removeEventListener("change", follow);
  }, []);

  const toggle = () => {
    try {
      localStorage.setItem("theme", isDark ? "light" : "dark");
    } catch (err) {} // storage can be blocked; the toggle still works
    setIsDark(!isDark);
  };

  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full text-ink/70 transition hover:bg-ink/5 hover:text-ink"
    >
      <FontAwesomeIcon icon={isDark ? faSun : faMoon} />
    </button>
  );
};

export default ThemeToggle;
