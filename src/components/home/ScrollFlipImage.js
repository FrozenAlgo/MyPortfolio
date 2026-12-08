"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import Image from "next/image";

export default function ScrollFlipImage({ children }) {
  const trackRef = useRef(null);
  const [showThirdFace, setShowThirdFace] = useState(false);
  const [layout, setLayout] = useState({ isCompact: false, edgeX: 0 });

  useEffect(() => {
    const updateLayout = () => {
      const w = window.innerWidth;
      const isCompact = w < 1024;
      // Card visual width: 144px * 0.88 (~127px) on <640px, 192px * 0.88 (~169px) on sm/md
      const visualHalfWidth = w < 640 ? 64 : 85;
      // Exact pixel distance from screen center to left/right edge with 16px padding
      const edgeX = isCompact ? Math.max(0, w / 2 - visualHalfWidth - 16) : 0;
      setLayout({ isCompact, edgeX });
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  // 1. Flip 0deg -> 180deg -> 360deg
  const rotateY = useTransform(
    smooth,
    [0.08, 0.42, 0.58, 0.92],
    [0, 180, 180, 360]
  );

  // 2. Pure numeric pixel interpolation (smooth, zero off-screen clipping)
  const x = useTransform(
    smooth,
    [0, 0.42, 0.58, 0.92],
    layout.isCompact
      ? [0, -layout.edgeX, -layout.edgeX, layout.edgeX]
      : ["0vw", "0vw", "0vw", "-26vw"]
  );

  // 3. Y-Axis Movement
  const y = useTransform(
    smooth,
    [0, 0.42, 0.58, 0.92],
    layout.isCompact ? ["2vh", "-23vh", "-23vh", "-25vh"] : ["120px", "0px", "0px", "90px"]
  );

  const scale = useTransform(
    smooth,
    [0, 0.42, 0.92],
    layout.isCompact ? [0.95, 0.88, 0.86] : [1, 1.08, 1.05]
  );

  useMotionValueEvent(rotateY, "change", (latest) => {
    setShowThirdFace(latest > 270);
  });

  return (
    <div ref={trackRef} className="relative min-h-[300vh]">
      {/* Sticky viewport layer */}
      <div className="sticky top-0 h-[100dvh] pointer-events-none flex items-center justify-center [perspective:1200px] z-10 overflow-x-clip">
        <motion.div
          style={{ rotateY, x, y, scale }}
          className="relative w-36 h-48 sm:w-48 sm:h-64 lg:w-64 lg:h-80 [transform-style:preserve-3d]"
        >
          {/* FRONT (0deg & 360deg) */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl [backface-visibility:hidden]">
            {!showThirdFace ? (
              <Image
                src="/images/cat.jpeg"
                fill
                className="object-cover"
                alt="Arham picture"
                priority
              />
            ) : (
              <div className="w-full h-full border border-zinc-200 dark:border-zinc-800 bg-emerald-950 text-emerald-100 p-3.5 sm:p-6 flex flex-col justify-between">
                <span className="font-sanscode text-[9px] sm:text-xs uppercase tracking-widest text-emerald-400">
                  // Core Stack
                </span>
                <div>
                  <h3 className="font-bitcount text-sm sm:text-2xl uppercase">
                    FULL-STACK → AI
                  </h3>
                  <p className="text-[10px] sm:text-xs mt-1 sm:mt-2 opacity-80 leading-relaxed">
                    Next.js, React, PHP, MySQL, Python. Shipping client sites
                    while leveling up in ML.
                  </p>
                </div>
                <span className="font-sanscode text-[9px] sm:text-xs text-emerald-400">
                  02 / Skills
                </span>
              </div>
            )}
          </div>

          {/* BACK (180deg): About Me */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 p-3.5 sm:p-6 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden]">
            <span className="font-sanscode text-[9px] sm:text-xs uppercase tracking-widest opacity-60">
              // About Me
            </span>
            <div>
              <h3 className="font-bitcount text-sm sm:text-2xl uppercase">
                Arham
              </h3>
              <p className="text-[10px] sm:text-xs mt-1 sm:mt-2 opacity-80 leading-relaxed">
                Full-stack first. AI next. Building in public as I learn.
              </p>
            </div>
            <span className="font-sanscode text-[9px] sm:text-xs">@2026</span>
          </div>
        </motion.div>
      </div>

      {/* 3 stacked sections passed as children */}
      <div className="absolute inset-0 flex flex-col">{children}</div>
    </div>
  );
}