"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { LucideEllipsis, Moon, Sun } from "lucide-react";
import RollingIcon from "../ui/RollingIcon";
import NavMenuDrawer from "./NavMenuDrawer";

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <>
      <header className="py-6 fixed top-0 left-0 w-full flex justify-center z-40 pointer-events-none">
        <nav className="pointer-events-auto dark:bg-white bg-black w-max mx-auto text-white dark:text-black flex items-center justify-between min-w-2xs px-4 py-2 rounded-2xl shadow-lg">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-bitcount font-semibold tracking-wider uppercase animate-spin-every-5s hover:[animation-play-state:paused] cursor-pointer"
          >
            Arham
          </Link>

          <div className="flex items-center gap-1">
            <RollingIcon
              type="button"
              aria-label="Toggle theme"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              icon={isDark ? Sun : Moon}
              className="hover:shadow-md rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800 text-white hover:text-black dark:text-black dark:hover:text-white py-2 px-3 transition-colors ease-in-out duration-200 cursor-pointer"
            />

            <RollingIcon
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              icon={LucideEllipsis}
              className="shadow-md stroke-3 bg-white dark:bg-black text-black dark:text-white py-2 px-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
            />
          </div>
        </nav>
      </header>

      <NavMenuDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}