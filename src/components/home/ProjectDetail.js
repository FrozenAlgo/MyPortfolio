"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronUp, GitBranch, Globe } from "lucide-react";
import Link from "next/link";

export default function ProjectDetail({ project , onClose}) {
  const [detailsOpen, setDetailsOpen] = useState(true);

  if (!project) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-6">
      {/* LEFT COLUMN: Framed Screenshot Showcase */}
      <div className="lg:col-span-5 lg:sticky lg:top-8 rounded-3xl bg-zinc-200/80 dark:bg-zinc-900 p-8 sm:p-12 flex items-center justify-center border border-zinc-300/60 dark:border-zinc-800">
        <Image
          src={project.docs[0]}
          width={1000}
          height={750}
          alt={`${project.title} preview`}
          className="w-full h-auto rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.18)] object-contain"
        />
      </div>

      {/* RIGHT COLUMN: Editorial Breakdown */}
      <div className="lg:col-span-7 space-y-6">
        {/* Title & Subtitle */}
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base opacity-65 mt-1">
            {project.subtitle}
          </p>  
        </div>

        {/* Collapsible Details Section */}
        <div className="border-t border-zinc-300/80 dark:border-zinc-800 pt-5">
          <button
            type="button"
            onClick={() => setDetailsOpen(!detailsOpen)}
            className="w-full flex items-center justify-between text-left font-medium text-sm sm:text-base cursor-pointer"
          >
            <span>Inside {project.title}</span>
            <ChevronUp
              className={`w-4 h-4 opacity-70 transition-transform duration-200 ${
                detailsOpen ? "rotate-0" : "rotate-180"
              }`}
            />
          </button>

          {detailsOpen && (
            <div className="mt-4 space-y-5">
              {/* Short Summary */}
              <p className="text-sm sm:text-base opacity-80 leading-relaxed">
                {project.summary || project.description}
              </p>

              {/* Slash-Separated Tech Stack (Python / Pandas / Next.js) */}
              {project.stack?.length > 0 && (
                <p className="text-xs sm:text-sm font-sanscode opacity-60 tracking-wide">
                  {project.stack.join("   /   ")}
                </p>
              )}

              {/* Highlight Metric / Milestone */}
              {project.highlight && (
                <p className="text-sm sm:text-base font-semibold">
                  {project.highlight}
                </p>
              )}

              {/* Live App & Source Links */}
              {(project.links?.live || project.links?.source) && (
                <div className="flex flex-wrap items-center gap-6 pt-1">
                  {project.links?.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 text-sm font-medium group"
                    >
                      <Globe className="w-4 h-4 opacity-70" />
                      <span>Live app</span>
                      <span className="p-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </a>
                  )}

                  {project.links?.source && (
                    <a
                      href={project.links.source}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 text-sm font-medium group"
                    >
                      <GitBranch className="w-4 h-4 opacity-70" />
                      <span>Source</span>
                      <span className="p-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900 group-hover:bg-zinc-900 group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </a>
                  )}
                </div>
              )}
                  <Link
                      href={`/projects/${project.slug}`}
                      onClick={() => onClose?.()}
                      className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:opacity-75"
                    >
                      <span>See Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                  </Link>
            </div>
          )}
        </div>

        {/* Bottom Narrative & Key Takeaways */}
        <div className="border-t border-zinc-300/80 dark:border-zinc-800 pt-6 space-y-3 text-sm sm:text-base opacity-80 leading-relaxed">
          <p>{project.description}</p>
          {project.bullets?.map((line, i) => (
            <p key={i} className="text-sm">
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}