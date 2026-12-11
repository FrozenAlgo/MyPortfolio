import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FOLDER_PROJECTS } from "@/data/projectsList";
import RollingTextButton from "@/components/ui/RollingTextButton";

export function generateStaticParams() {
  return FOLDER_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

async function ProjectContent({ params }) {
  const { slug } = await params;
  const currentIndex = FOLDER_PROJECTS.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = FOLDER_PROJECTS[currentIndex];
  const prevProject =
    currentIndex > 0 ? FOLDER_PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < FOLDER_PROJECTS.length - 1
      ? FOLDER_PROJECTS[currentIndex + 1]
      : null;

  const [thumbnail, ...galleryImages] = project.docs || [];

  return (
    <div className="space-y-12">
      {/* Hero Title, Subtitle & Action Links */}
      <header className="space-y-6 border-b border-zinc-300/80 dark:border-zinc-800 pb-10">
        <div className="space-y-2">
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-xl opacity-65">{project.subtitle}</p>
        </div>

        <p className="text-base sm:text-lg opacity-85 leading-relaxed max-w-3xl">
          {project.summary || project.description}
        </p>

        {/* Tech Stack + Live/Source RollingTextButtons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
          {project.stack?.length > 0 && (
            <p className="text-xs sm:text-sm font-sanscode opacity-65">
              {project.stack.join("   /   ")}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
              >
                <RollingTextButton
                  icon="ArrowUpRight"
                  btn_text="Live app"
                  className="px-4 py-2.5 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-medium shadow-sm"
                />
              </a>
            )}

            {project.links?.source && (
              <a
                href={project.links.source}
                target="_blank"
                rel="noreferrer"
              >
                <RollingTextButton
                  icon="ArrowUpRight"
                  btn_text="Source code"
                  className="px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-sm font-medium hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Primary Thumbnail Showcase (docs[0]) */}
      {thumbnail && (
        <section className="rounded-3xl bg-zinc-200/80 dark:bg-zinc-900 p-6 sm:p-12 border border-zinc-300/60 dark:border-zinc-800">
          <Image
            src={thumbnail}
            width={1400}
            height={900}
            priority
            alt={`${project.title} main preview`}
            className="w-full h-auto rounded-2xl shadow-2xl object-contain"
          />
        </section>
      )}

      {/* Overview, Highlight & Technical Breakdown */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
        <div className="md:col-span-4 space-y-4">
          <h2 className="text-xs font-sanscode uppercase tracking-widest opacity-55">
            Key Outcome
          </h2>
          {project.highlight && (
            <p className="text-lg font-bold leading-snug">
              {project.highlight}
            </p>
          )}
        </div>

        <div className="md:col-span-8 space-y-5 text-sm sm:text-base opacity-85 leading-relaxed">
          <h2 className="text-xs font-sanscode uppercase tracking-widest opacity-55">
            Overview &amp; Architecture
          </h2>
          <p>{project.description}</p>

          {project.bullets?.length > 0 && (
            <ul className="space-y-3 pt-2 border-t border-zinc-300/70 dark:border-zinc-800">
              {project.bullets.map((bullet, idx) => (
                <li key={idx} className="list-disc list-inside text-sm">
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Additional Screenshots Gallery (docs[1], docs[2], ...) */}
      {galleryImages.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-zinc-300/80 dark:border-zinc-800">
          <h2 className="text-xs font-sanscode uppercase tracking-widest opacity-55">
            Screens &amp; Visuals
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galleryImages.map((imgSrc, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 p-5 sm:p-8 border border-zinc-300/60 dark:border-zinc-800"
              >
                <Image
                  src={imgSrc}
                  width={1000}
                  height={750}
                  alt={`${project.title} screenshot ${idx + 2}`}
                  className="w-full h-auto rounded-xl shadow-lg object-contain"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Case Study Footer Navigation */}
      <nav
        aria-label="Project pagination"
        className="flex items-center justify-between gap-4 pt-8 border-t border-zinc-300/80 dark:border-zinc-800"
      >
        <div>
          {prevProject && (
            <Link href={`/projects/${prevProject.slug}`}>
              <RollingTextButton
                icon="ArrowLeft"
                iconLeft
                btn_text={prevProject.title}
                className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-800 text-xs sm:text-sm font-medium"
              />
            </Link>
          )}
        </div>

        <div>
          {nextProject && (
            <Link href={`/projects/${nextProject.slug}`}>
              <RollingTextButton
                icon="ArrowRight"
                btn_text={nextProject.title}
                className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-800 text-xs sm:text-sm font-medium"
              />
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}

export default function ProjectCaseStudyPage({ params }) {
  return (
    <main className="min-h-screen px-6 sm:px-16 lg:px-24 pt-28 pb-20">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Static Top Navigation Shell (renders instantly) */}
        <div className="flex items-center justify-between">
          <Link href="/projects">
            <RollingTextButton
              icon="ArrowLeft"
              iconLeft
              btn_text="All Works"
              className="px-3.5 py-2 rounded-xl border border-zinc-300/80 dark:border-zinc-800 text-xs font-sanscode"
            />
          </Link>

          <span className="text-xs font-sanscode uppercase tracking-widest opacity-50">
            Case Study
          </span>
        </div>

        {/* Dynamic params access wrapped in Suspense */}
        <Suspense
          fallback={
            <div className="space-y-6 animate-pulse pt-4">
              <div className="h-12 w-2/3 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-6 w-1/3 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-96 w-full rounded-3xl bg-zinc-200 dark:bg-zinc-800" />
            </div>
          }
        >
          <ProjectContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}