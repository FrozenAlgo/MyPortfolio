"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, X } from "lucide-react";
import RollingIcon from "../ui/RollingIcon";
import { siteStatus } from "@/data/info";

export default function AiAssistant({ onClose }) {
    return (

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end justify-end p-4 sm:p-6"
        >

            <motion.div
                initial={{
                    opacity: 0,
                    scaleY: 0.15,
                    scaleX: 0.75,
                    y: 40
                }}
                animate={{
                    opacity: 1,
                    scaleY: 1,
                    scaleX: 1,
                    y: 0
                }}
                exit={{
                    opacity: 0,
                    scaleY: 0.15,
                    scaleX: 0.75,
                    y: 40,
                    transition: {
                        duration: 0.22,
                        ease: [0.32, 0.72, 0, 1] // Snappy tuck-back curve
                    }
                }}
                transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 22,
                    mass: 0.8
                }}
                onClick={(e) => e.stopPropagation()}
                className="origin-bottom-right text-black dark:text-white rounded-2xl w-full sm:w-96 md:w-[420px] h-[75vh] bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden"
            >
                <div className="top-layer flex justify-between items-center border-b border-zinc-200 dark:border-zinc-800 p-5">
                    <div className="flex items-center gap-3">
                        <div className="group h-10 w-10 shrink-0 perspective-[1000px]">
                            <div className="flex h-full w-full items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black font-bold transition-transform duration-500 transform-3d group-hover:rotate-y-180">
                                <span>A</span>
                            </div>
                        </div>
                        <div>
                            <h6 className="font-bold text-sm">Arham&apos;s AI Assistant</h6>
                            <p className="text-zinc-500 text-xs">
                                Projects, skills &amp; experience
                            </p>
                        </div>
                    </div>


                    <RollingIcon
                        type="button"
                        onClick={onClose}
                        aria-label="Close AI assistant"
                        className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                        icon={X}
                    />

                </div>
                <div className="my-auto px-5 font-bold text-2xl">
                    Get to know
                    Arham's work.
                </div>
                <form className="mt-auto pb-5 px-5 relative">
                    <textarea type="text" className="w-full border border-zinc-300 dark:border-zinc-700 focus:outline-zinc-400 dark:focus:outline-zinc-500 px-2 py-3 rounded-2xl placeholder:text-sm"
                        disabled={siteStatus.isUnderConstruction}
                        placeholder={
                            siteStatus.isUnderConstruction
                                ? "AI Assistant is currently under construction..."
                                : "Ask me anything..."
                        } />
                    <RollingIcon
                        type="submit"
                        aria-label="Back to top"
                        icon={ArrowUp}
                        className=" right-5 bottom-5 me-2 mb-4 bg-black p-1 text-white dark:bg-white dark:text-black rounded-2xl"
                        posAbs="absolute"
                    />
                </form>
            </motion.div>
        </motion.div>
    );
}