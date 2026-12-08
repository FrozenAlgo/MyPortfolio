"use client";

import { useRef } from "react";
import { EXPERIENCE } from "@/data/data";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const DESKTOP_WAVE_PATH = `
  M 24 14
  C 100 14, 115 78, 190 78
  C 265 78, 280 14, 356 14
  C 430 14, 446 78, 522 78
  C 596 78, 612 14, 688 14
  C 762 14, 778 78, 860 78
`;

const MOBILE_WAVE_PATH = `
  M 20 0
  C 32 60, 8 120, 20 180
  C 32 240, 8 300, 20 360
  C 32 420, 8 480, 20 540
  C 32 570, 12 590, 20 600
`;

export default function ExperienceTimeline() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 70%"],
  });

  // Softer spring = slower, silkier ink flow behind your scroll
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  // Stretch across [0, 0.95] so it draws gradually across the whole section
  const desktopClip = useTransform(
    smooth,
    [0, 0.95],
    ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]
  );

  const mobileClip = useTransform(
    smooth,
    [0, 0.95],
    ["inset(0 0 100% 0)", "inset(0 0 0% 0)"]
  );

  return (
    <div ref={containerRef} className="relative mt-10">
      {/* 1. DESKTOP 6-POINT HORIZONTAL WAVE (lg and up) */}
      <div className="hidden lg:block absolute top-0 left-0 w-full h-[100px] pointer-events-none z-0">
        {/* Faint background track */}
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d={DESKTOP_WAVE_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="text-zinc-200 dark:text-zinc-800"
          />
        </svg>

        {/* Full dark curve revealed smoothly via CSS clip-path */}
        <motion.div
          style={{ clipPath: desktopClip }}
          className="absolute inset-0"
        >
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <path
              d={DESKTOP_WAVE_PATH}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              vectorEffect="non-scaling-stroke"
              className="text-zinc-900 dark:text-zinc-100"
            />
          </svg>
        </motion.div>
      </div>

      {/* 2. MOBILE VERTICAL WAVE (below md only — md stays clean without a line) */}
      <div className="block md:hidden absolute top-3 left-0 w-7 h-[calc(100%-5.5rem)] pointer-events-none z-0">
        {/* Faint background track */}
        <svg
          viewBox="0 0 40 600"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d={MOBILE_WAVE_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="text-zinc-200 dark:text-zinc-800"
          />
        </svg>

        {/* Full dark curve revealed top-to-bottom via CSS clip-path */}
        <motion.div
          style={{ clipPath: mobileClip }}
          className="absolute inset-0"
        >
          <svg
            viewBox="0 0 40 600"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <path
              d={MOBILE_WAVE_PATH}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              vectorEffect="non-scaling-stroke"
              className="text-zinc-900 dark:text-zinc-100"
            />
          </svg>
        </motion.div>
      </div>

      {/* Responsive Grid: 1 col (mobile) -> 2 cols staggered (md) -> 6 cols wave (lg) */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 md:gap-x-10 md:gap-y-12 lg:gap-5">
        {EXPERIENCE.map((item, idx) => {
          const isLow = idx % 2 !== 0;

          return (
            <motion.div
              key={`${item.title}-${idx}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.1 }}
              className={`flex lg:flex-col gap-5 lg:gap-6 ${isLow ? "md:mt-10 lg:mt-16" : "md:mt-0 lg:mt-0"
                }`}
            >
              {/* THE DOT */}
              <div
                className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 ${item.isCurrent
                  ? "bg-zinc-900 border-zinc-900 dark:bg-zinc-100 dark:border-zinc-100"
                  : "bg-stone-100 border-zinc-400 dark:bg-zinc-950 dark:border-zinc-600"
                  }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${item.isCurrent
                    ? "bg-white dark:bg-zinc-900"
                    : "bg-zinc-900 dark:bg-zinc-100"
                    }`}
                />
              </div>

              {/* THE TEXT CONTENT */}
              <div className="space-y-2 mt-1 lg:mt-2">
                <div className="flex flex-wrap items-center gap-2">
                  {item.badge && (
                    <span className="px-2.5 py-0.5 rounded bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-medium">
                      {item.badge}
                    </span>
                  )}
                  {item.date && (
                    <span className="text-xs opacity-60">{item.date}</span>
                  )}
                </div>

                <h3 className="text-lg xl:text-xl font-bold leading-snug">
                  {item.title}
                </h3>

                <div>
                  <p className="text-sm font-semibold">{item.org}</p>
                  {item.location && (
                    <p className="text-xs opacity-60">{item.location}</p>
                  )}
                </div>

                <p className="text-xs xl:text-sm opacity-75 leading-relaxed pt-1">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}