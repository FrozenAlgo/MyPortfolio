import { GithubIcon, LinkedinIcon } from "./Icons";

export const siteStatus = {
  isUnderConstruction: true, // Flip to false when your new features are ready
  message: "Building v2 — new AI features dropping soon",
};
export const SITE_INFO = {
  name: "Muhammad Arham Rehan",
  shortName: "Arham",
  brandHandle: "FrozenAlgo",
  role: "Full-Stack Developer · Learning AI",
  tagline: "Shipping web products. Leveling up in AI.",
  location: "Islamabad, Pakistan",
  year: "2026",
  availability:
    "Whether it's a full-time role or a freelance project, my inbox is open.",
  currentWork: {
    org: "OFFSCRIPT Marketing Agency",
    title: "Co-Founder",
    location: "Islamabad, Pakistan",
  },
  contact: {
    email: "arhamrehan427@gmail.com", // Replace with your real email
    phone: "+92 3485661021", // Replace or set to null if you don't want it public
    phoneHref: "tel:+923485661021",
    defaultSubject: "Project / Role Inquiry",
  },
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/arhamsheikh5661",
      icon: LinkedinIcon,
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/FrozenAlgo",
      icon: GithubIcon,
    },

  ],
};
