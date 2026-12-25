import type { Project } from "@/components/project-card";
import type { Mark } from "@/components/about/row-card";

// Every row starts with a square: `logo`, a picture in /public, or the shape until there is one.
type SkillGroup = Mark & { label: string; items: readonly string[] };
type Tool = Mark & { name: string; use: string };
// A job or a course, dated in years. Leave out `start` to show one year.
type HistoryEntry = Mark & {
  start?: string;
  end?: string;
  description?: string;
  /** Where the name leads: the site of the company, or the page of the course or certificate. */
  url?: string;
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
    "I started out as a full-stack engineer. Then I kept having opinions about the spacing, the layout and what the buttons said, so I went and studied design too. Now I do both, from Atlanta, and I prototype ideas with Claude until one is worth building.",
    "Over about 7 years, I’ve helped people send gift cards and pick a college. These days I like building design system components for other engineers. When the parts are accessible and consistent, everyone builds faster and nobody fixes keyboard support twice.",
    "I care most about the details you’d only notice if they were wrong. Somebody has to worry about those, and I volunteered.",
  ],
  avatarUrl: "/me.jpeg",
  hero: {
    // Both sentences are one heading. The no-break spaces keep the name whole, "a" off a line's end
    // and "code" off a line of its own.
    headline: "I’m Francisco\u00a0Santana, a\u00a0frontend design engineer.",
    detail: "I take interfaces from first sketch to shipped\u00a0code.",
  },
  // The button at the top right of every page.
  cta: { label: "Work with me", href: "/about" },
  // What Francisco knows. The programs used to do it are in `tools`.
  skills: [
    {
      shape: "pinwheel",
      label: "Frontend",
      items: ["React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      shape: "tower",
      label: "Design",
      items: ["Design systems", "Design tokens", "Web accessibility", "shadcn/ui"],
    },
    {
      shape: "coil",
      label: "Testing",
      items: ["React Testing Library", "Jest", "Vitest", "Playwright"],
    },
    { shape: "pipe", label: "Backend", items: ["Node.js", "Python", "PostgreSQL"] },
  ] satisfies SkillGroup[] as SkillGroup[],
  // Logos fill their square like an app icon: the mark on its brand color. The marks come from the
  // CC0 sets github.com/gilbarbara/logos and github.com/simple-icons/simple-icons.
  tools: [
    { logo: "/logos/figma.svg", name: "Figma", use: "Design" },
    { logo: "/logos/penpot.svg", name: "Penpot", use: "Design" },
    { logo: "/logos/storybook.svg", name: "Storybook", use: "Component library" },
    { logo: "/logos/claude-code.svg", name: "Claude Code", use: "AI coding" },
    { logo: "/logos/vscode.svg", name: "VS Code", use: "Code editor" },
    { logo: "/logos/ghostty.svg", name: "Ghostty", use: "Terminal" },
    { logo: "/logos/git.svg", name: "Git", use: "Version control" },
    { logo: "/logos/github.svg", name: "GitHub", use: "Code hosting and review" },
    { logo: "/logos/vercel.svg", name: "Vercel", use: "Hosting" },
    { logo: "/logos/docker.svg", name: "Docker", use: "Containers" },
    { logo: "/logos/obsidian.svg", name: "Obsidian", use: "Notes" },
  ] satisfies Tool[] as Tool[],
  // The logo is the Home link. Each page needs its picture for the mobile menu: public/nav/<page>.webp.
  navbar: [
    { href: "/work", label: "Work", flag: "work" },
    { href: "/about", label: "About", flag: null },
  ] as const,
  // The holding page (public/coming-soon.html) repeats these by hand.
  contact: {
    email: "santana.francisco@pm.me",
    // Placeholder: it only points back at the links. Use a PDF without a phone number.
    resume: "/about#contact",
    social: {
      GitHub: "https://github.com/frvncisco",
      LinkedIn: "https://www.linkedin.com/in/santanafrancisco/",
    },
  },

  // The empty slot on top of the jobs, while Francisco is looking. Set to null to take it away.
  nextJob: {
    shape: "flower",
    company: "Your company",
    title: "Frontend Design Engineer",
    when: "Next",
    description: "This spot is open, and so is my inbox",
  } as (Mark & Record<"company" | "title" | "when" | "description", string>) | null,

  work: [
    {
      logo: "/logos/niche.svg",
      company: "Niche",
      url: "https://www.niche.com/",
      title: "Senior Frontend Software Engineer",
      end: "2026",
      description:
        "Connecting students and schools from first message to enrollment, with upfront college offers and clear next steps",
    },
    {
      logo: "/logos/niche.svg",
      company: "Niche",
      url: "https://www.niche.com/",
      title: "Frontend Software Engineer",
      start: "2021",
      end: "2026",
      description:
        "Guiding parents and students from K-12 to college, with the facts to choose schools, majors and places to live",
    },
    {
      logo: "/logos/blackhawk-network.webp",
      company: "Blackhawk Network",
      url: "https://blackhawknetwork.com/",
      title: "Software Engineer",
      start: "2019",
      end: "2021",
      description:
        "Making gifting easy and personal for shoppers, with physical and digital gift cards from the brands they love",
    },
  ] satisfies Job[] as Job[],
  // Newest first, certificates included.
  education: [
    {
      logo: "/logos/coursera.svg",
      school: "Coursera",
      // Placeholder until there is the address of the certificate itself.
      url: "https://www.coursera.org/",
      degree: "Google AI Essentials",
      end: "2026",
    },
    {
      logo: "/logos/qtbipoc-design.webp",
      school: "QTBIPOC Design",
      url: "https://qtbipoc.design/ux-bootcamp",
      degree: "UX Bootcamp",
      end: "2024",
    },
    {
      logo: "/logos/coursera.svg",
      school: "Coursera",
      // Placeholder until there is the address of the certificate itself.
      url: "https://www.coursera.org/",
      degree: "Google UX Design",
      end: "2024",
    },
    {
      logo: "/logos/unh.svg",
      school: "University of New Hampshire",
      url: "https://www.unh.edu/ceps/computer-science",
      degree: "BS in Computer Science",
      end: "2019",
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
