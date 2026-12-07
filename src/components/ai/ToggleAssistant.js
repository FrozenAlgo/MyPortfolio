"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, BotMessageSquare } from "lucide-react";
import RollingIcon from "../ui/RollingIcon";
import AiAssistant from "./AiAssistant";

export default function ToggleAssistant() {
    const [showAssistant, setShowAssistant] = useState(false);
    return (
        <>
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0, scale: 0.85, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.85, y: 12 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="relative "
                >


                    <RollingIcon
                        type="button"
                        aria-label="Back to top"
                        icon={BotMessageSquare}
                        onClick={() => {
                            setShowAssistant(true)
                        }}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg stroke-3 bg-black text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors cursor-pointer mb-6 me-6"
                    />
                </motion.div>
                {showAssistant &&
                    <AiAssistant
                        key="ai-assistant"
                        onClose={() => setShowAssistant(false)} />
                }
            </AnimatePresence>
        </>

    )
}