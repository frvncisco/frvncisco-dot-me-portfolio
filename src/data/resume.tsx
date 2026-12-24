import type { Project } from "@/components/project-card";
import type { SkillGroup } from "@/components/skills-list";

// A job or a course. Leave out `start` to show only when it finished. Add `logo` (a square image in
// public/) once it is real.
type HistoryEntry = {
  start?: string;
  end?: string;
  description?: string;
  logo?: string;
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
  avatarUrl: "/me.jpeg",
  hero: {
    // Both sentences are one heading. The no-break spaces keep the name whole, "a" off a line's end
    // and "code" off a line of its own.
    headline: "I’m Francisco\u00a0Santana, a\u00a0frontend design engineer.",
    detail: "I take interfaces from first sketch to shipped\u00a0code.",
  },
  // The button at the top right of every page.
  cta: { label: "Work with me", href: "/about#contact" },
  skills: [
    { icon: "code", label: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind"] },
    { icon: "grid", label: "Design systems", items: ["Storybook", "Design tokens", "Radix"] },
    {
      icon: "terminal",
      label: "Backend and tooling",
      items: ["Node.js", "Python", "Docker", "Git", "Vitest", "Playwright"],
    },
    { icon: "pencil", label: "Design", items: ["Figma", "Penpot"] },
  ] satisfies SkillGroup[] as SkillGroup[],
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
      company: "Niche",
      title: "Senior Frontend Software Engineer",
      start: "Mar 2026",
      end: "Aug 2026",
    },
    {
      company: "Niche",
      title: "Frontend Software Engineer",
      start: "Nov 2021",
      end: "Mar 2026",
      description:
        "Built React and TypeScript components for the shared design system, a tracker that guides students through college enrollment, and the form integration behind Direct Admissions.",
    },
    {
      company: "Blackhawk Network",
      title: "Software Engineer",
      start: "Mar 2019",
      end: "Nov 2021",
      description:
        "Built storefront features in React and Django for branded gift cards, including a card-design carousel and a gift-message composer.",
    },
  ] satisfies Job[] as Job[],
  education: [
    { school: "Coursera", degree: "Google UX Design Professional Certificate", end: "Jul 2024" },
    {
      school: "University of New Hampshire",
      degree: "Bachelor of Science in Computer Science",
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
