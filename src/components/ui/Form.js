"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Copy,
} from "lucide-react";
import { SITE_INFO } from "@/data/info";


const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/your-username",
    icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/FrozenAlgo",
    icon: GithubIcon,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/your-username",
    icon: InstagramIcon,
  },
];

export default function ContactForm() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  const handleCreateDraft = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      formData.name
        ? `Project / Role Inquiry from ${formData.name}`
        : "Project / Role Inquiry"
    );

    const body = encodeURIComponent(
      `${formData.message}\n\n—\nFrom: ${formData.name || "Visitor"}${
        formData.email ? ` (${formData.email})` : ""
      }`
    );

    window.location.href = `mailto:${SITE_INFO.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-start">
    {/* LEFT COLUMN: Section Tag, Heading, Direct Email + Copy, Socials */}
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="lg:col-span-5 space-y-8"
    >
        {/* Matching your portfolio's numbered section header */}
        <div className="max-w-xs">
        <h2 className="font-sanscode text-xl uppercase tracking-widest opacity-60 mb-4 flex justify-between items-center border-b border-b-gray-200 dark:border-zinc-800">
            06 / Contact
            <Image
            src="/OrangeCatPeeping-ezgif.com-crop.gif"
            width={40}
            height={40}
            alt="cat peeping gif"
            />
        </h2>
        </div>

        <div className="space-y-4">
        <h2 className="text-5xl sm:text-7xl font-bold tracking-tight leading-none">
            Let’s talk.
        </h2>
        <p className="text-base sm:text-lg opacity-70 max-w-sm leading-relaxed">
            Whether it’s a full-time role or a freelance project, my inbox is
            open.
        </p>
        </div>

        {/* Direct Email + One-Click Copy Button */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
        <a
            href={`mailto:${SITE_INFO.contact.email}`}
            className="inline-flex items-center gap-1.5 text-base sm:text-lg font-semibold hover:opacity-75 transition-opacity"
        >
            <span>{SITE_INFO.contact.email}</span>
            <ArrowUpRight className="w-4 h-4" />
        </a>

        <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            title={copied ? "Copied!" : "Copy email"}
            className="p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900 hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
        >
            {copied ? (
            <Check className="w-4 h-4 text-emerald-500" />
            ) : (
            <Copy className="w-4 h-4" />
            )}
        </motion.button>

        {copied && (
            <span className="text-xs font-sanscode text-emerald-600 dark:text-emerald-400">
            Copied!
            </span>
        )}
        </div>

        {/* Social Links Row */}
        <div className="flex flex-wrap items-center gap-6 pt-4">
        {SOCIALS.map((item) => {
            const Icon = item.icon;
            return (
            <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium opacity-75 hover:opacity-100 transition-opacity"
            >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
            </a>
            );
        })}
        </div>
    </motion.div>

    {/* RIGHT COLUMN: Minimalist Underline Form */}
    <motion.form
        onSubmit={handleCreateDraft}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="lg:col-span-7 space-y-10 lg:pt-14"
    >
        {/* Row 1: Your Name & Email Address */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="space-y-3">
            <label
            htmlFor="contact-name"
            className="block text-xs sm:text-sm font-semibold"
            >
            Your name
            </label>
            <input
            id="contact-name"
            type="text"
            required
            value={formData.name}
            onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
            }
            placeholder="What should I call you?"
            className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 focus:border-zinc-900 dark:focus:border-zinc-100 pb-3 text-sm sm:text-base placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors"
            />
        </div>

        <div className="space-y-3">
            <label
            htmlFor="contact-email"
            className="block text-xs sm:text-sm font-semibold"
            >
            Email address
            </label>
            <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
            }
            placeholder="you@company.com"
            className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 focus:border-zinc-900 dark:focus:border-zinc-100 pb-3 text-sm sm:text-base placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors"
            />
        </div>
        </div>

        {/* Row 2: Message Textarea */}
        <div className="space-y-3">
        <label
            htmlFor="contact-message"
            className="block text-xs sm:text-sm font-semibold"
        >
            What do you have in mind?
        </label>
        <textarea
            id="contact-message"
            rows={4}
            required
            value={formData.message}
            onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
            }
            placeholder="A little about your opportunity or project..."
            className="w-full bg-transparent border-b border-zinc-300 dark:border-zinc-700 focus:border-zinc-900 dark:focus:border-zinc-100 pb-3 text-sm sm:text-base placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors resize-y"
        />
        </div>

        {/* Submit Button */}
        <div>
        <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-4 px-6 py-4 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity cursor-pointer group"
        >
            <span>Create email draft</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.button>
        </div>
    </motion.form>
    </div>
  );
}