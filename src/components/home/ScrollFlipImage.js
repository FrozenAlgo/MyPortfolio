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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  // 1. Flip 0deg (Face 1) -> 180deg (Face 2) -> 360deg (Face 3)
  const rotateY = useTransform(
    smooth,
    [0.08, 0.42, 0.58, 0.92],
    [0, 180, 180, 360]
  );

  // 2. Diagonal glide in Stage 3 (0.58 -> 0.92):
  // Desktop: bottom-left (-26vw, +90px)
  // Mobile:  top-left (-25vw, -150px) so right-aligned text sits cleanly below/beside it
  const x = useTransform(
    smooth,
    [0, 0.58, 0.92],
    ["0vw", "0vw", isMobile ? "-25vw" : "-26vw"]
  );

  const y = useTransform(
    smooth,
    [0, 0.42, 0.58, 0.92],
    isMobile ? [35, 35, 35, -150] : [120, 0, 0, 90]
  );

  const scale = useTransform(
    smooth,
    [0, 0.5, 0.92],
    isMobile ? [0.95, 1, 0.78] : [1, 1.08, 1.05]
  );

  // Swap front face from Photo (Face 1) to Card 3 once rotated past 270deg
  useMotionValueEvent(rotateY, "change", (latest) => {
    setShowThirdFace(latest > 270);
  });

  return (
    <div ref={trackRef} className="relative min-h-[300vh]">
      {/* Sticky viewport layer that carries the flipping card across all 3 sections */}
      <div className="sticky top-0 h-[100dvh] pointer-events-none flex items-center justify-center [perspective:1200px] z-10">
        <motion.div
          style={{ rotateY, x, y, scale }}
          className="relative w-44 h-56 sm:w-56 sm:h-72 md:w-64 md:h-80 [transform-style:preserve-3d]"
        >
          {/* FRONT (0deg & 360deg): Swaps between Portrait and Core Stack */}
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
              <div className="w-full h-full border border-zinc-200 dark:border-zinc-800 bg-emerald-950 text-emerald-100 p-4 sm:p-6 flex flex-col justify-between">
                <span className="font-sanscode text-[10px] sm:text-xs uppercase tracking-widest text-emerald-400">
                  // Core Stack
                </span>
                <div>
                  <h3 className="font-bitcount text-lg sm:text-2xl uppercase">
                    Full-Stack &amp; AI
                  </h3>
                  <p className="text-[11px] sm:text-xs mt-1.5 sm:mt-2 opacity-80 leading-relaxed">
                    Next.js, Python, FastAPI, RAG pipelines &amp; interactive UI.
                  </p>
                </div>
                <span className="font-sanscode text-[10px] sm:text-xs text-emerald-400">
                  02 / Skills
                </span>
              </div>
            )}
          </div>

          {/* BACK (180deg): About Me */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 p-4 sm:p-6 flex flex-col justify-between [transform:rotateY(180deg)] [backface-visibility:hidden]">
            <span className="font-sanscode text-[10px] sm:text-xs uppercase tracking-widest opacity-60">
              // About Me
            </span>
            <div>
              <h3 className="font-bitcount text-lg sm:text-2xl uppercase">
                Arham
              </h3>
              <p className="text-[11px] sm:text-xs mt-1.5 sm:mt-2 opacity-80 leading-relaxed">
                Building interactive AI &amp; full-stack web experiences.
              </p>
            </div>
            <span className="font-sanscode text-[10px] sm:text-xs">@2026</span>
          </div>
        </motion.div>
      </div>

      {/* 3 stacked sections passed as children */}
      <div className="absolute inset-0 flex flex-col">{children}</div>
    </div>
  );
}