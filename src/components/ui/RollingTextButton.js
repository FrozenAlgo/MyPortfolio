"use client";

import { motion } from "framer-motion";
import {
  Ellipsis,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  ArrowDown,
  FolderKanban,
  Globe,
  GitBranch,
  ExternalLink,
  Code2,
} from "lucide-react";

const ICONS = {
  ArrowDown,
  arrowdown: ArrowDown,
  Ellipsis,
  ellipsis: Ellipsis,
  LucideEllipsis: Ellipsis,
  ArrowRight,
  arrowright: ArrowRight,
  ArrowLeft,
  arrowleft: ArrowLeft,
  ArrowUpRight,
  arrowupRight: ArrowUpRight,
  arrowupright: ArrowUpRight,
  Sparkles,
  sparkles: Sparkles,
  FolderKanban,
  folderkanban: FolderKanban,
  Globe,
  globe: Globe,
  GitBranch,
  gitbranch: GitBranch,
  ExternalLink,
  externallink: ExternalLink,
  Code2,
  code2: Code2,
};

export default function RollingTextButton({
  icon,
  btn_text,
  className = "",
  onClick,
  iconLeft = false,
  ...props
}) {
  const Icon =
    typeof icon === "string"
      ? ICONS[icon] || ICONS[icon.toLowerCase()]
      : icon;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.94 }}
      className={`relative overflow-hidden inline-flex items-center justify-center select-none cursor-pointer ${className}`}
      {...props}
    >
      {/* Layer 1: Slides up and out */}
      <motion.span
        variants={{
          rest: { y: "0%" },
          hover: { y: "-145%" },
        }}
        transition={{ type: "spring", stiffness: 350, damping: 22 }}
        className="inline-flex items-center justify-center gap-2 leading-none"
      >
        {iconLeft && Icon && <Icon className="w-4 h-4 shrink-0" />}
        {btn_text && <span>{btn_text}</span>}
        {!iconLeft && Icon && <Icon className="w-4 h-4 shrink-0" />}
      </motion.span>

      {/* Layer 2: Slides up from bottom into center */}
      <motion.span
        aria-hidden="true"
        variants={{
          rest: { y: "145%" },
          hover: { y: "0%" },
        }}
        transition={{ type: "spring", stiffness: 350, damping: 22 }}
        className="absolute inset-0 inline-flex items-center justify-center gap-2 leading-none"
      >
        {iconLeft && Icon && <Icon className="w-4 h-4 shrink-0" />}
        {btn_text && <span>{btn_text}</span>}
        {!iconLeft && Icon && <Icon className="w-4 h-4 shrink-0" />}
      </motion.span>
    </motion.button>
  );
}