"use client";
// import ToggleAssistant from "@/components/ai/ToggleAssistant";
import ExperienceTimeline from "@/components/home/ExperienceTimeline";
import ProjectDetail from "@/components/home/ProjectDetail";
import ScrollFlipImage from "@/components/home/ScrollFlipImage";
import FolderPocket from "@/components/ui/FolderPocket";
import ContactForm from "@/components/ui/Form";
import RollingIcon from "@/components/ui/RollingIcon";
import RollingTextButton from "@/components/ui/RollingTextButton";
import { TECH_STACK } from "@/data/data";
import { FOLDER_PROJECTS } from "@/data/projectsList";
// import { TECH_STACK } from "@/data/techStack";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bot, LucideEllipsis, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";


// D:\CODES\my-portfolio\src\assets\walk.json

export default function Home() {
  const STEP_OFFSETS = ["md:mt-0", "md:mt-16", "md:mt-32"];
  const [selectedProject, setSelectedProject] = useState(null);
  const handleSelectedProject = (project) => {
    setSelectedProject(project);
  };

  return (
    <div className="">
      <ScrollFlipImage>
        {/* SECTION 1: Hero */}
        <section className="min-h-screen flex flex-col justify-between">
          <div className="flex pt-12 sm:pt-10 items-center justify-center mt-16 sm:mt-20 px-4 z-20">
            <h1 className="flex flex-col items-center text-[clamp(2.6rem,11.5vw,8rem)] font-bold uppercase tracking-wide leading-none select-none">
              <span className="relative">
                <span className="absolute -left-6 sm:-left-16 lg:-left-24 top-1/2 -translate-y-1/2 text-[clamp(1.6rem,7vw,6rem)] font-medium drop-shadow-[2px_2px_0px_rgba(0,0,0,0.2)]">
                  &lt;
                </span>
                Software
              </span>
              <span className="relative">
                Engineer
                <span className="absolute -right-9 sm:-right-24 lg:-right-32 bottom-0.5 sm:bottom-1 text-[clamp(1.6rem,7vw,6rem)] font-medium drop-shadow-[2px_2px_0px_rgba(0,0,0,0.2)]">
                  /&gt;
                </span>
              </span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-2 text-sm sm:text-xl md:text-2xl px-6 pb-6 font-sanscode text-center sm:text-left" data-hide-scroll="60">
            <span className="font-bold text-3xl lg:text-5xl">@2026</span>
            <span className="me-12">
              {"{{ "}
              / NEXT.JS · FULL-STACK &amp; LEARNING AI
              <span className="ms-1 inline-block h-4 border-l-2 border-current animate-ping" />
              {" }}"}
            </span>
          </div>
        </section>

        {/* SECTION 2: Card LEFT + Header/Name RIGHT on <lg; original 3-column split on lg+ */}
        <section
          className="min-h-screen flex flex-col lg:flex-row items-start lg:items-center justify-between px-6 sm:px-16 py-24 lg:py-0"
          id="about"
        >
          <div className="w-full lg:max-w-sm space-y-4">
            {/* Top block sits on the RIGHT beside the top-left card on sm/md */}
            {/* SECTION 2 top header block */}
            <div className="w-[54%] sm:w-[64%] lg:w-full ml-auto text-right lg:text-left space-y-2">
              <h2 className="font-sanscode text-xs sm:text-xl uppercase tracking-widest opacity-60 flex justify-end lg:justify-between items-center gap-1.5 border-b border-b-gray-200 dark:border-zinc-700 pb-1">
                <span>01 / Introduction</span>
                <Image
                  src="/OrangeCatPeeping-ezgif.com-crop.gif"
                  width={32}
                  height={32}
                  className="shrink-0"
                  alt="cat peeping gif"
                />
              </h2>
              <h4 className="text-lg sm:text-3xl tracking-wide font-bold leading-snug">
                Hi, I&apos;m Muhammad Arham Rehan. <br /> Full-Stack Developer.
              </h4>
            </div>

            {/* Bio & Currently at block sits cleanly below the card on sm/md */}
            <div className="w-[92%] lg:w-full ml-auto pt-4 lg:pt-0 border-r-2 border-zinc-300 dark:border-zinc-700 pr-4 lg:border-r-0 lg:pr-0 text-right lg:text-left">
              <p className="my-2 sm:my-4 text-xs sm:text-base lg:text-lg font-light">
                Recent BSCS grad. I build full-stack products, ship client work, and
                learn by making things that actually get used, did real internship
                systems in Next.js and PHP/MySQL, and I&apos;m seriously moving into AI
                through a full-time bootcamp - not as a side hobby, as the next chapter.
              </p>
              <div>
                <hr className="border-gray-300 dark:border-zinc-800 my-3 sm:my-4" />
                <h6 className="font-semibold opacity-75 tracking-tight text-xs sm:text-sm">
                  Currently at :
                </h6>
                <p className="font-bold text-base sm:text-xl my-1">OFFSCRIPT</p>
                <p className="font-semibold text-xs sm:text-base">Co-Founder</p>
                <p className="text-xs sm:text-base">
                  Building the agency and shipping client websites (Next.js).
                </p>
                <p className="text-xs sm:text-base text-zinc-400">
                  Islamabad, Pakistan
                </p>
              </div>
            </div>
          </div>

          <div className="w-[92%] lg:w-full lg:max-w-sm ml-auto lg:ml-0 text-right mt-6 lg:mt-0">
            <p className="text-xs sm:text-sm opacity-75 my-3 sm:my-4">
              Scroll down if you&apos;re curious. Or don&apos;t. I&apos;m not your
              manager.
            </p>
            <RollingTextButton
              icon="ArrowDown"
              className="shadow-md stroke-3 bg-white dark:bg-black text-black dark:text-white py-2 px-3 rounded-lg hover:bg-white hover:text-black"
              btn_text="Show me the work"
              href="#projects"
            />
          </div>
        </section>

        {/* SECTION 3: Card RIGHT + Header/Title LEFT on <lg; original right-aligned layout on lg+ */}
        <section className="min-h-screen flex items-center justify-start lg:justify-end px-6 sm:px-20 py-20 lg:py-0">
          <div className="w-full lg:w-1/2 space-y-5">
            {/* Top block sits on the LEFT beside the top-right card on sm/md */}
            <div className="w-[54%] sm:w-[64%] lg:w-full mr-auto lg:mr-0 text-left space-y-3">
              <h4 className="font-sanscode text-xs sm:text-xl uppercase tracking-widest opacity-60 flex justify-between items-center gap-1.5 border-b border-b-gray-200 dark:border-zinc-700 pb-1">
                <span>02 / What I Do</span>
                <Image
                  src="/OrangeCatPeeping-ezgif.com-crop.gif"
                  width={32}
                  height={32}
                  className="shrink-0"
                  alt="cat peeping gif"
                />
              </h4>

              <h2 className="text-xl sm:text-5xl font-bold leading-tight">
                I ship websites and break things until they work.
              </h2>
            </div>

            {/* Lower block expands cleanly below the card on sm/md */}
            <div className="w-[92%] lg:w-full mr-auto lg:mr-0 space-y-3 pt-4 lg:pt-0 border-l-2 border-zinc-300 dark:border-zinc-700 pl-4 lg:border-l-0 lg:pl-0">
              <h4 className="font-semibold text-sm sm:text-base opacity-85">
                Mostly client work + random experiments that somehow become real
                projects.
              </h4>
              <ul className="text-xs sm:text-base opacity-80 leading-relaxed space-y-1">
                <span className="block mb-1 font-medium">
                  Most of my recent work lives in two places:
                </span>
                <li className="list-disc list-inside">
                  Client websites through OFFSCRIPT (Next.js + Tailwind) and some
                  special ingredients
                </li>
                <li className="list-disc list-inside">
                  Real business systems with PHP + MySQL (yes, still relevant)
                </li>
                <li className="list-disc list-inside">
                  Whatever interactive stuff I feel like building that week
                </li>
              </ul>
              <p className="text-xs sm:text-base opacity-80 leading-relaxed">
                Started in PHP, moved into React/Next.js, currently poking at AI
                tooling without pretending I&apos;m an expert. Honesty &gt; . &lt; .
              </p>
            </div>
          </div>
        </section>
      </ScrollFlipImage>
      <section className="min-h-screen   px-8 sm:px-20" id="skills">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="w-full">
            <h2 className="font-sanscode text-xl uppercase tracking-widest opacity-60 my-4 flex justify-between items-center border-b border-b-gray-200 dark:border-zinc-700">
              03 / How I Do It
              <Image
                src="/OrangeCatPeeping-ezgif.com-crop.gif"
                width={40}
                height={40}
                // className="flex items-center w-10 h-10"
                alt="cat peeping gif"
              />
            </h2>
            <h2 className="text-3xl sm:text-5xl font-bold">Tech Stack.</h2>
          </div>
          {/* <h1 className="font-sanscode text-3xl tracking-wide">Tech Stack </h1> */}
          <p>
            {/* The tools behind my work. */}
            The tools I actually use. Not the ones I put on my resume to look
            cool.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 my-6" >
          {TECH_STACK.map((category, index) => (
            <div
              key={category.title}
            // className={`border-t-2 border-t-black pt-4 ${STEP_OFFSETS[index] || ""}`}
            >
              <div
                className={`relative border-b-2 border-b-black/80 dark:border-b-white/20 pt-4 ${STEP_OFFSETS[index] || ""}`}
              >
                <img
                  src="/walk.gif"
                  alt="Walking robot"
                  className="absolute -bottom-3 w-14 h-14 animate-walk-across pointer-events-none"
                />
              </div>
              <h3 className="text-2xl font-bold my-2 font-sanscode">
                {category.title}
              </h3>
              <p className="text-sm opacity-60 mb-6">{category.subtitle}</p>

              <div className="flex flex-wrap gap-4">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className={`px-5 py-3 lg:py-4 rounded-md text-sm cursor-zoom-in transition-colors font-sanscode ${skill.highlighted
                      ? "bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                      : "bg-zinc-100 hover:bg-zinc-900 hover:text-white dark:bg-zinc-800 dark:hover:bg-zinc-100 dark:hover:text-zinc-900"
                      }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="px-8 sm:px-20 py-20 min-h-screen">
        <div className="flex flex-col md:flex-row justify-between items-center" id="projects">
          <div>
            <h2 className="font-sanscode text-xl uppercase tracking-widest opacity-60 my-4 flex justify-between items-center border-b border-b-gray-200 dark:border-zinc-700">
              04 / Selected Work
              <Image
                src="/OrangeCatPeeping-ezgif.com-crop.gif"
                width={40}
                height={40}
                // className="flex items-center w-10 h-10"
                alt="cat peeping gif"
              />
            </h2>
            <h2 className="text-3xl sm:text-5xl font-bold">
              Things I actually shipped.
            </h2>
          </div>
          <p>
            Client work, internship stuff, and experiments. Click a folder if
            you're curious.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOLDER_PROJECTS.filter((project) => project.featured).map((project) => (
            <FolderPocket
              key={project.slug}
              project={project}
              onSelect={() => handleSelectedProject(project)}
            />
          ))}
          <Link className="flex items-center gap-2" href="/projects">
            <span className="font-bitcount text-2xl hover:invert-[.3] hover:underline">
              Explore More
            </span>
            <RollingIcon
              icon={ArrowUpRight}
              className="bg-black text-white dark:invert transition duration-300 ease-in-out hover:invert-[.2] dark:hover:invert-[.8] p-3 rounded-2xl"
              href="/projects"
            />
          </Link>
        </div>
      </section>

      {/* project Detail  */}
      {/* Project Detail Overlay Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-stone-100/95 dark:bg-zinc-950/95 backdrop-blur-md px-6 sm:px-16 py-10"
          >
            <div className="max-w-6xl mx-auto">
              {/* Top Bar matching reference ("Project details" + square X button) */}
              <div className="flex justify-between items-center pb-6">
                <span className="text-sm font-medium opacity-70">
                  Project details
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white/70 dark:bg-zinc-900 hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-200 cursor-pointer group"
                >
                  <X className="w-4 h-4 transition-transform duration-200 group-hover:rotate-90" />
                </button>
              </div>

              <ProjectDetail project={selectedProject}
                onClose={() => setSelectedProject(null)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* EXPERIENCE */}
      <section className="px-8 sm:px-20 py-20 min-h-screen" id="experience">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-sanscode text-xl uppercase tracking-widest opacity-60 my-4 flex justify-between items-center border-b border-b-gray-200 dark:border-zinc-700">
              05 / When did i do it
              <Image
                src="/OrangeCatPeeping-ezgif.com-crop.gif"
                width={40}
                height={40}
                // className="flex items-center w-10 h-10"
                alt="cat peeping gif"
              />
            </h2>
            <h2 className="text-3xl sm:text-5xl font-bold">Experience.</h2>
          </div>
          <p>Current work. Back to the foundations.</p>
        </div>
        <ExperienceTimeline />
      </section>



      <section id="contact" className="px-8 sm:px-20 py-24">
        <ContactForm />
      </section>
    </div>
  );
}
