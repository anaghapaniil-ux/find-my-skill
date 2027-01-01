"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

function getInitialTheme(): "light" | "dark" {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export function Navbar() {
  const pathname = usePathname();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [overrideTheme, setOverrideTheme] = useState<"light" | "dark" | null>(
    null
  );

  const theme: "light" | "dark" = !isClient
    ? "light"
    : (overrideTheme ?? getInitialTheme());

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setOverrideTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
  };

  const cta =
    pathname === "/find-my-skill"
      ? { href: "/learning-path", label: "Learning Path" }
      : pathname === "/learning-path"
        ? { href: "/find-my-skill", label: "Retake Quiz" }
        : { href: "/find-my-skill", label: "Find My Skill" };

  return (
    <header>
      <nav className="navbar">
        <Link href="/" className="logo">
          FindMySkill<span>.</span>
        </Link>

        <div className="nav-links">
          <Link
            href="/"
            className={pathname === "/" ? "active" : undefined}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            href="/explore-skills"
            className={pathname === "/explore-skills" ? "active" : undefined}
            aria-current={pathname === "/explore-skills" ? "page" : undefined}
          >
            Explore Skills
          </Link>
          <Link
            href="/find-my-skill"
            className={pathname === "/find-my-skill" ? "active" : undefined}
            aria-current={pathname === "/find-my-skill" ? "page" : undefined}
          >
            Find My Skill
          </Link>
          <Link
            href="/learning-path"
            className={pathname === "/learning-path" ? "active" : undefined}
            aria-current={pathname === "/learning-path" ? "page" : undefined}
          >
            Learning Path
          </Link>
          <Link
            href="/about"
            className={pathname === "/about" ? "active" : undefined}
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            About
          </Link>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {isClient ? (theme === "dark" ? "☀" : "☾") : "☾"}
          </button>
          <Link href={cta.href} className="nav-btn">
            {cta.label}
          </Link>
        </div>
      </nav>
    </header>
  );
}
