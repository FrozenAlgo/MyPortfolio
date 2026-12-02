"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const PRIMARY_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

const SECONDARY_LINKS = [
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Freelance", href: "/#projects" },
  { label: "World of Arham", href: "/#playground" },
];

const EMAIL = "your.email@gmail.com";

const SOCIALS = [
  {
    name: "Instagram",
    href: "https://instagram.com/your-username",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/FrozenAlgo",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/your-username",
    icon: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export default function NavMenuDrawer({ isOpen, onClose }) {
  // Close on Escape key & lock page scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Slide-In Right Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            aria-label="Navigation menu"
            className="relative z-10 flex h-full w-full max-w-xl flex-col justify-between rounded-none sm:rounded-l-[2rem] bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 px-8 py-8 sm:px-14 sm:py-10 shadow-2xl"
          >
            {/* Top Bar: close label + circular X button */}
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-3 cursor-pointer group"
              >
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
                  close
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 transition-transform duration-200 group-hover:scale-105 group-hover:rotate-90">
                  <X className="h-4 w-4" />
                </span>
              </button>
            </div>

            {/* Center Links Block */}
            <div className="my-auto space-y-10 py-6">
              <nav className="flex flex-col items-start space-y-2 sm:space-y-3">
                {PRIMARY_LINKS.map((item, idx) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="text-4xl sm:text-6xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 hover:opacity-65 transition-opacity block leading-[1.15]"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Secondary Row */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.3 }}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400"
              >
                {SECONDARY_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </motion.div>
            </div>

            {/* Bottom Row: Email on Left + Round Social Icons on Right */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
              <a
                href={`mailto:${EMAIL}`}
                className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 hover:underline"
              >
                {EMAIL}
              </a>

              <div className="flex items-center gap-2.5">
                {SOCIALS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:scale-105 transition-transform"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}