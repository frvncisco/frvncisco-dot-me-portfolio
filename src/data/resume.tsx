import type { Project } from "@/components/project-card";
import type { Mark } from "@/components/about/row-card";

// Every row starts with a square: `logo`, a picture in /public, or the shape until there is one.
type SkillGroup = Mark & { label: string; items: readonly string[] };
type Tool = Mark & { name: string; use: string };
// A job or a course. Leave out `start` to show only when it finished.
type HistoryEntry = Mark & {
  start?: string;
  end?: string;
  description?: string;
};
type Job = HistoryEntry & { company: string; title: string };
type Course = HistoryEntry & { school: string; degree: string };

// Below, `satisfies` catches misspelled fields, which `as` alone lets through. `as` then keeps the
// optional fields readable while no entry has them yet.
export const DATA = {
  name: "Francisco Santana",
  url: "https://heyfrancisco.sh",
  location: "Atlanta, GA",
  description:
    "An Atlanta-based software engineer who builds across the stack and sweats the UI details.",
  bio: [
    "I'm a software engineer in Atlanta. I've spent about 7 years building web applications, and these days that mostly means React and TypeScript.",
    "The part I'm most drawn to is the shared layer: design systems and components that help other engineers build consistent, accessible UI.",
  ],
  // Finishes "Outside of work, I'm:". Text in [brackets] is still to be written.
  outsideOfWork: ["[something you do]", "[something you’re into]", "[something funny and true]"],
  avatarUrl: "/me.jpeg",
  hero: {
    // Both sentences are one heading. The no-break spaces keep the name whole, "a" off a line's end
    // and "code" off a line of its own.
    headline: "I’m Francisco\u00a0Santana, a\u00a0frontend design engineer.",
    detail: "I take interfaces from first sketch to shipped\u00a0code.",
  },
  // The button at the top right of every page.
  cta: { label: "Work with me", href: "/about#contact" },
  // What Francisco knows, apart from the programs used to do it.
  skills: [
    { shape: "pinwheel", label: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind"] },
    { shape: "tower", label: "Design systems", items: ["Design tokens", "Radix"] },
    { shape: "pipe", label: "Backend", items: ["Node.js", "Python"] },
  ] satisfies SkillGroup[] as SkillGroup[],
  // Logos are square SVGs with their own margin, from the CC0 set github.com/gilbarbara/logos.
  tools: [
    { logo: "/logos/figma.svg", name: "Figma", use: "Design" },
    { logo: "/logos/penpot.svg", name: "Penpot", use: "Design" },
    { logo: "/logos/storybook.svg", name: "Storybook", use: "Component library" },
    { logo: "/logos/vitest.svg", name: "Vitest", use: "Unit tests" },
    { logo: "/logos/playwright.svg", name: "Playwright", use: "Browser tests" },
    { logo: "/logos/git.svg", name: "Git", use: "Version control" },
    { logo: "/logos/docker.svg", name: "Docker", use: "Containers" },
  ] satisfies Tool[] as Tool[],
  // The logo is the Home link. Each page needs its picture for the mobile menu: public/nav/<page>.webp.
  navbar: [
    { href: "/work", label: "Work", flag: "work" },
    { href: "/about", label: "About", flag: null },
  ] as const,
  // The holding page (public/coming-soon.html) repeats these by hand.
  contact: {
    email: "santana.francisco@pm.me",
    social: {
      GitHub: "https://github.com/frvncisco",
      LinkedIn: "https://www.linkedin.com/in/santanafrancisco/",
      Instagram: "https://www.instagram.com/heyfrancisco.sh/",
    },
  },

  work: [
    {
      shape: "arch",
      company: "Niche",
      title: "Senior Frontend Software Engineer",
      start: "Mar 2026",
      end: "Aug 2026",
    },
    {
      shape: "wheel",
      company: "Niche",
      title: "Frontend Software Engineer",
      start: "Nov 2021",
      end: "Mar 2026",
      description:
        "Design system components, an enrollment tracker and the form behind Direct Admissions.",
    },
    {
      shape: "coil",
      company: "Blackhawk Network",
      title: "Software Engineer",
      start: "Mar 2019",
      end: "Nov 2021",
      description: "Storefront features for branded gift cards, in React and Django.",
    },
  ] satisfies Job[] as Job[],
  // Newest first, certificates included.
  education: [
    {
      shape: "pinwheel",
      school: "Coursera",
      degree: "Google AI Essentials",
      end: "Nov 2026",
    },
    {
      shape: "arch",
      school: "QTBIPOC Design",
      degree: "UX Bootcamp",
      end: "Dec 2024",
    },
    {
      shape: "petal",
      school: "Coursera",
      degree: "Google UX Design Professional Certificate",
      end: "Jul 2024",
    },
    {
      shape: "ball",
      school: "University of New Hampshire",
      degree: "BS in Computer Science",
      end: "Dec 2019",
    },
  ] satisfies Course[] as Course[],
  // Text in [brackets] is still to be written. /work stays behind FEATURE_WORK until it is.
  projects: [
    {
      title: "Direct Admissions at Niche",
      meta: "Product · [Year]",
      description:
        "A third-party form integration for Niche's college admissions program, led end to end from pilot to wider rollout.",
      featured: true,
    },
    {
      title: "Figment",
      meta: "Design system · [Year]",
      description: "A personal design system, built from scratch in Figma.",
    },
    {
      title: "Atlanta events",
      meta: "Side project · [Year]",
      description: "An interactive React sheet of the city's annual festivals.",
    },
    {
      title: "Homelab",
      meta: "Infrastructure · [Year]",
      description: "A self-hosted Unraid server: services, networking and a local LLM stack.",
      featured: true,
    },
  ] satisfies Project[] as Project[],
};
