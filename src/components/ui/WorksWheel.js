"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import RollingTextButton from "@/components/ui/RollingTextButton";

const CARD_H = 0.30; // Trimmed so the top card clears the fixed ARHAM pill navbar
const CARD_MAX_W = 0.32;
const CARD_RATIO = 1.45;
const STEP = 36;
const DRUM = 2.35;
const LENS = 2.8;
const RING_R = 1.15;
const BOW = 1.85;
const TITLE = 0.105;
const INDEX = 0.038;
const CULL = 1.7;

const WHEEL_UNITS = 850;
const DRAG_UNITS = 400;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rad = (deg) => (deg * Math.PI) / 180;

const bowAt = (drumDeg, bow) => -bow * (1 - Math.cos(rad(drumDeg)));

function place(ringDeg, drumDeg, ringR, drumR, bow, m) {
    return (
        `translateX(${m * bowAt(drumDeg, bow)}px)` +
        ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
        ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
    );
}

const AESTHETIC_PALETTES = [
    {
        bg: "#090d16",
        orb1: "radial-gradient(circle at 75% 25%, rgba(56, 189, 248, 0.55), transparent 58%)",
        orb2: "radial-gradient(circle at 20% 85%, rgba(99, 102, 241, 0.45), transparent 60%)",
        accent: "#7dd3fc",
        motif: "orbit",
    },
    {
        bg: "#0f0a0a",
        orb1: "radial-gradient(circle at 70% 30%, rgba(251, 113, 133, 0.52), transparent 55%)",
        orb2: "radial-gradient(circle at 25% 80%, rgba(245, 158, 11, 0.38), transparent 60%)",
        accent: "#fda4af",
        motif: "eclipse",
    },
    {
        bg: "#081210",
        orb1: "radial-gradient(circle at 80% 75%, rgba(52, 211, 153, 0.5), transparent 58%)",
        orb2: "radial-gradient(circle at 20% 20%, rgba(20, 184, 166, 0.35), transparent 55%)",
        accent: "#6ee7b7",
        motif: "beam",
    },
    {
        bg: "#0d0914",
        orb1: "radial-gradient(circle at 30% 25%, rgba(192, 132, 252, 0.55), transparent 56%)",
        orb2: "radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.4), transparent 60%)",
        accent: "#d8b4fe",
        motif: "ribbon",
    },
    {
        bg: "#0a0e14",
        orb1: "radial-gradient(circle at 25% 70%, rgba(34, 211, 238, 0.52), transparent 55%)",
        orb2: "radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.45), transparent 58%)",
        accent: "#67e8f9",
        motif: "portal",
    },
    {
        bg: "#120d08",
        orb1: "radial-gradient(circle at 75% 70%, rgba(251, 146, 60, 0.52), transparent 58%)",
        orb2: "radial-gradient(circle at 20% 25%, rgba(244, 63, 94, 0.35), transparent 55%)",
        accent: "#fdba74",
        motif: "wave",
    },
];

function AestheticCardArt({ project, index, action }) {
    const palette = AESTHETIC_PALETTES[index % AESTHETIC_PALETTES.length];

    return (
        <span
            style={{ backgroundColor: palette.bg }}
            className="relative block size-full overflow-hidden rounded-xl border border-white/15 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.7)]"
        >
            <span
                style={{ background: palette.orb1 }}
                className="pointer-events-none absolute inset-0"
            />
            <span
                style={{ background: palette.orb2 }}
                className="pointer-events-none absolute inset-0"
            />

            <svg
                viewBox="0 0 200 140"
                className="pointer-events-none absolute inset-0 size-full opacity-35"
                fill="none"
            >
                {palette.motif === "orbit" && (
                    <>
                        <circle cx="145" cy="42" r="46" stroke="white" strokeWidth="0.6" />
                        <circle
                            cx="145"
                            cy="42"
                            r="24"
                            stroke="white"
                            strokeWidth="0.6"
                            strokeDasharray="2 3"
                        />
                    </>
                )}
                {palette.motif === "eclipse" && (
                    <>
                        <circle
                            cx="138"
                            cy="48"
                            r="26"
                            fill="black"
                            fillOpacity="0.65"
                            stroke="white"
                            strokeWidth="0.7"
                        />
                        <ellipse
                            cx="138"
                            cy="48"
                            rx="68"
                            ry="14"
                            transform="rotate(-18 138 48)"
                            stroke="white"
                            strokeWidth="0.6"
                        />
                    </>
                )}
                {palette.motif === "beam" && (
                    <>
                        <line x1="20" y1="120" x2="180" y2="20" stroke="white" strokeWidth="0.8" />
                        <line
                            x1="45"
                            y1="130"
                            x2="195"
                            y2="35"
                            stroke="white"
                            strokeWidth="0.4"
                            strokeDasharray="3 3"
                        />
                    </>
                )}
                {palette.motif === "ribbon" && (
                    <path
                        d="M-10 95 C 55 35, 125 115, 210 40"
                        stroke="white"
                        strokeWidth="0.8"
                    />
                )}
                {palette.motif === "portal" && (
                    <rect
                        x="112"
                        y="24"
                        width="64"
                        height="92"
                        rx="32"
                        stroke="white"
                        strokeWidth="0.7"
                    />
                )}
                {palette.motif === "wave" && (
                    <path
                        d="M0 80 Q 50 45, 100 80 T 200 80"
                        stroke="white"
                        strokeWidth="0.7"
                    />
                )}
            </svg>

            <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.08] via-transparent to-black/60" />

            <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between">
                <span
                    style={{ color: palette.accent }}
                    className="font-sanscode text-[8px] sm:text-[9px] uppercase tracking-[0.2em] opacity-90 truncate"
                >
                    {project.cardTheme?.tag || `0${(index % 9) + 1}`}
                </span>
                <span className="hidden sm:inline font-sanscode text-[9px] text-white/40">
                    {project.stack?.[0]}
                </span>
            </div>

            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                <p className="text-xs sm:text-base font-semibold tracking-tight truncate">
                    {project.title}
                </p>

                {action && (
                    <span className="bg-white/15 backdrop-blur-md border border-white/20 text-white hidden sm:flex shrink-0 translate-y-1 items-center gap-1 rounded-full px-2.5 py-1 text-[0.65rem] font-medium opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight className="size-3" />
                        {action}
                    </span>
                )}
            </div>
        </span>
    );
}

export default function WorksWheel({
    projects = [],
    label = "Works '26",
    action = "View",
    className = "",
}) {
    const stageRef = useRef(null);
    const wheelRef = useRef(null);
    const cardRefs = useRef([]);
    const labelRef = useRef(null);
    const infoRef = useRef(null);

    const turn = useRef(0);
    const target = useRef(0);
    const drag = useRef(null);
    const didDrag = useRef(false);
    const settling = useRef(0);

    const [active, setActive] = useState(0);
    const [stage, setStage] = useState({ w: 0, h: 0 });
    const [reduced, setReduced] = useState(false);

    // Repeat projects smoothly if fewer than 10 so the ring stays dense and balanced
    const ringItems = useMemo(() => {
        if (!projects.length) return [];
        const minSlots = 10;
        if (projects.length >= minSlots) {
            return projects.map((project, idx) => ({
                project,
                realIndex: idx,
                slotKey: `${project.slug}-${idx}`,
            }));
        }
        const copies = Math.ceil(minSlots / projects.length);
        const filled = [];
        for (let c = 0; c < copies; c++) {
            projects.forEach((project, idx) => {
                filled.push({
                    project,
                    realIndex: idx,
                    slotKey: `${project.slug}-copy-${c}-${idx}`,
                });
            });
        }
        return filled;
    }, [projects]);

    const count = ringItems.length;
    const last = Math.max(count - 1, 0);

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const read = () => setReduced(query.matches);
        read();
        query.addEventListener("change", read);
        return () => query.removeEventListener("change", read);
    }, []);

    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
        read();
        const ro = new ResizeObserver(read);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const metrics = useMemo(() => {
        const { w, h } = stage;
        const isMobile = w > 0 && w < 768;

        const cardW = isMobile
            ? Math.min(w * 0.56, h * 0.28 * CARD_RATIO)
            : Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
        const cardH = cardW / CARD_RATIO;
        const drumR = cardH * DRUM;
        const ringR = cardH * (isMobile ? 1.05 : RING_R);
        const ringScale = count
            ? clamp((((2 * Math.PI * ringR) / count) * 0.84) / (cardW || 1), 0.16, 1)
            : 1;

        return {
            isMobile,
            cardW,
            cardH,
            ringR,
            ringScale,
            drumR,
            bow: cardH * (isMobile ? 0.55 : BOW),
            depth: cardH * LENS,
            title: Math.max(22, cardH * TITLE),
            index: Math.max(12, cardH * INDEX),
        };
    }, [stage, count]);

    useEffect(() => {
        if (!stage.h || !count) return;
        let frame = 0;
        const { ringR, ringScale, drumR, bow } = metrics;

        const draw = () => {
            frame = requestAnimationFrame(draw);

            const gap = target.current - turn.current;
            if (Math.abs(gap) < 0.0005) turn.current = target.current;
            else turn.current += gap * (reduced ? 1 : EASE);

            const t = turn.current;
            const m = clamp(t, 0, 1);
            const pos = Math.max(0, t - 1);

            if (wheelRef.current) {
                wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
            }

            for (let i = 0; i < count; i++) {
                const d = i - pos;
                const drumDeg = d * STEP;
                const card = cardRefs.current[i];

                if (card) {
                    card.style.transform = place(
                        d * (360 / count),
                        drumDeg,
                        ringR,
                        drumR,
                        bow,
                        m
                    );
                    card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? "0" : "1";
                    card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
                }

                const face = card?.firstElementChild;
                if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
            }

            if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
            if (infoRef.current) {
                infoRef.current.style.opacity = String(m);
                infoRef.current.style.pointerEvents = m > 0.6 ? "auto" : "none";
            }

            const nearSlot = clamp(Math.round(pos), 0, last);
            const realIdx = ringItems[nearSlot]?.realIndex ?? 0;
            setActive((prev) => (prev === realIdx ? prev : realIdx));
        };

        frame = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(frame);
    }, [metrics, stage.h, count, last, reduced, ringItems]);

    const to = useCallback(
        (next) => {
            target.current = clamp(next, 0, last + 1);
        },
        [last]
    );

    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;

        const onWheel = (event) => {
            const next = target.current + event.deltaY / WHEEL_UNITS;
            if (next > 0 && next < last + 1) event.preventDefault();
            to(next);

            window.clearTimeout(settling.current);
            settling.current = window.setTimeout(
                () => to(Math.round(target.current)),
                SETTLE
            );
        };

        el.addEventListener("wheel", onWheel, { passive: false });
        return () => {
            el.removeEventListener("wheel", onWheel);
            window.clearTimeout(settling.current);
        };
    }, [to, last]);

    const activeProject = projects[active];

    return (
        <section
            aria-label={label}
            className={`relative h-full min-h-[32rem] w-full overflow-hidden select-none ${className}`}
        >
            {/* 3D Interactive Stage */}
            <div
                ref={stageRef}
                tabIndex={0}
                role="listbox"
                aria-label={label}
                aria-activedescendant={`works-wheel-slot-${active}`}
                className="absolute inset-0 cursor-grab touch-pan-x outline-none active:cursor-grabbing"
                style={{ perspective: `${metrics.depth}px` }}
                onPointerDown={(event) => {
                    drag.current = event.clientY;
                    didDrag.current = false;
                }}
                onPointerMove={(event) => {
                    if (drag.current === null) return;
                    const delta = drag.current - event.clientY;
                    if (Math.abs(delta) > 4) didDrag.current = true;
                    to(target.current + delta / DRAG_UNITS);
                    drag.current = event.clientY;
                }}
                onPointerUp={() => {
                    drag.current = null;
                    if (didDrag.current && target.current > 0.5) {
                        to(Math.round(target.current));
                    }
                }}
                onPointerCancel={() => {
                    drag.current = null;
                }}
                onKeyDown={(event) => {
                    if (event.key === "ArrowDown") to(Math.round(target.current) + 1);
                    else if (event.key === "ArrowUp") to(Math.round(target.current) - 1);
                    else return;
                    event.preventDefault();
                }}
            >
                <div
                    ref={wheelRef}
                    className="absolute top-[43%] md:top-[57%] left-1/2 [transform-style:preserve-3d]"
                >
                    {ringItems.map(({ project, realIndex, slotKey }, i) => (
                        <Link
                            key={slotKey}
                            id={`works-wheel-slot-${i}`}
                            role="option"
                            aria-selected={realIndex === active}
                            href={`/projects/${project.slug}`}
                            draggable={false}
                            onClick={(e) => {
                                if (didDrag.current) {
                                    e.preventDefault();
                                    return;
                                }

                                // Unfold ring into vertical drum & scroll sequence automatically to this card,
                                // or open case study if already front-and-center in drum view
                                if (turn.current < 0.85 || realIndex !== active) {
                                    e.preventDefault();
                                    to(i + 1);
                                }
                            }}
                            ref={(node) => {
                                cardRefs.current[i] = node;
                            }}
                            className="group absolute [backface-visibility:hidden]"
                            style={{
                                width: metrics.cardW,
                                height: metrics.cardH,
                                marginLeft: -metrics.cardW / 2,
                                marginTop: -metrics.cardH / 2,
                            }}
                        >
                            <AestheticCardArt
                                project={project}
                                index={realIndex}
                                action={action}
                            />
                        </Link>
                    ))}
                </div>
            </div>

            {/* Center Ring Title */}
            <div
                ref={labelRef}
                className="pointer-events-none absolute inset-x-0 top-[43%] md:top-[57%] -translate-y-1/2 flex flex-col items-center justify-center text-center tracking-tight px-4"
            >
                <span
                    className="font-bold leading-none"
                    style={{ fontSize: metrics.title }}
                >
                    {label}
                </span>
                <span className="mt-2.5 font-sanscode text-[10px] sm:text-[11px] uppercase tracking-[0.2em] opacity-45">
                    Click, scroll, or drag
                </span>
            </div>

            {/* Project Info: Bottom docked on small screens, Left-side on desktop (md+) */}
            {activeProject && (
                <div
                    ref={infoRef}
                    className="pointer-events-none opacity-0 z-30 fixed md:absolute bottom-6 inset-x-5 md:inset-x-auto md:bottom-auto md:top-[57%] md:left-[7%] md:-translate-y-1/2 md:max-w-xs rounded-2xl md:rounded-none bg-white/85 dark:bg-zinc-950/85 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border border-zinc-200/80 dark:border-zinc-800/80 md:border-none p-4 md:p-0 shadow-lg md:shadow-none flex flex-col items-center md:items-start text-center md:text-left space-y-1.5 md:space-y-2.5"
                >
                    <p className="font-sanscode text-[11px] uppercase tracking-widest opacity-55">
                        {String(active + 1).padStart(2, "0")} /{" "}
                        {String(projects.length).padStart(2, "0")}
                    </p>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight leading-tight">
                        {activeProject.title}
                    </h2>
                    <p className="text-xs sm:text-sm opacity-70 line-clamp-2 max-w-md">
                        {activeProject.subtitle}
                    </p>
                    <div className="pt-1.5">
                        <Link href={`/projects/${activeProject.slug}`}>
                            <RollingTextButton
                                icon="ArrowUpRight"
                                btn_text="Open Case Study"
                                className="px-4 py-2 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-semibold shadow-sm"
                            />
                        </Link>
                    </div>
                </div>
            )}

            {/* Right-Hand Project Index (Desktop) */}
            <ol
                className="hidden md:block absolute top-[57%] -translate-y-1/2 right-[3%] lg:right-[4%] text-right leading-[1.9] z-30"
                style={{ fontSize: metrics.index }}
            >
                {projects.map((project, i) => (
                    <li key={project.slug}>
                        <button
                            type="button"
                            onClick={() => to(i + 1)}
                            className={`cursor-pointer transition-all outline-none ${i === active
                                ? "opacity-100 font-bold"
                                : "opacity-40 hover:opacity-85"
                                }`}
                        >
                            {project.title}
                        </button>
                    </li>
                ))}
            </ol>
        </section>
    );
}