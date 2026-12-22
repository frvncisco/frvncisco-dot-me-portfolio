// Sample copy for the prototypes. Facts not on the live site are in [brackets], like the live
// page's placeholders, so none of it passes for real copy if a variant is promoted.

export const intro = {
  lead: "I build the shared layer.",
  rest: "Design systems, components and the small details that make an interface work for everyone.",
};

export const bio = [
  "I'm a software engineer in Atlanta. I've spent about 7 years building web applications, and these days that mostly means React and TypeScript.",
  "The part I'm most drawn to is the shared layer: design systems and components that help other engineers build consistent, accessible UI.",
];

export const facts: [term: string, detail: string][] = [
  ["Based in", "Atlanta, GA"],
  ["Doing", "Frontend and design systems"],
  ["Years in", "About 7"],
  ["Works in", "React, TypeScript, Next.js"],
  ["Designs in", "Penpot"],
  ["Off the clock", "Homelab, gaming, karaoke"],
];

export const toolkit = [
  { title: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS"] },
  { title: "Design", items: ["Design systems", "Accessibility", "Penpot", "Figma"] },
  { title: "Tools", items: ["Git", "Storybook", "Vitest", "Playwright"] },
];

export const principles = [
  {
    title: "Accessible by default",
    body: "Keyboard, contrast and screen readers are part of done, not a later ticket.",
  },
  {
    title: "The boring parts matter",
    body: "Focus rings, empty states and error copy are where an interface earns trust.",
  },
  {
    title: "Design and code in one loop",
    body: "I'd rather prototype in the real stack than argue about a static mockup.",
  },
  {
    title: "Leave it better",
    body: "Every component should be a little easier for the next person to use.",
  },
];

export const offClock = [
  "Tinkering with my homelab.",
  "Gaming.",
  "Karaoke.",
  "Making my apartment look good.",
];

export const roadmap = [
  {
    when: "Now",
    items: ["Rebuilding this site in public", "[What you're learning right now]"],
  },
  { when: "Next", items: ["Writing about design systems", "[A side project you're planning]"] },
  { when: "Later", items: ["[A bigger goal for the next few years]"] },
];

export const faq = [
  {
    q: "What are you working on now?",
    a: "Rebuilding this site from the ground up, in the open. [Add what you're doing at work.]",
  },
  {
    q: "Are you open to new roles?",
    a: "[Yes / no / it depends. Say what kind of team and work you're looking for.]",
  },
  {
    q: "Why Penpot instead of Figma?",
    a: "It's open source and it speaks CSS, so the design and the code share one vocabulary. [Edit to taste.]",
  },
  {
    q: "What's on your desk?",
    a: "[Your setup: keyboard, monitor, the homelab rack in the corner.]",
  },
];

export const timeline = [
  {
    year: "2026",
    entries: [
      { tag: "Site", text: "Started rebuilding heyfrancisco.me in public." },
      { tag: "Work", text: "[What you shipped this year.]" },
    ],
  },
  { year: "2024", entries: [{ tag: "Life", text: "[A move, a milestone, a trip.]" }] },
  {
    year: "2022",
    entries: [{ tag: "Work", text: "Left Niche after a year and a half on the frontend." }],
  },
  {
    year: "2021",
    entries: [
      { tag: "Work", text: "Joined Niche as a Frontend Software Engineer." },
      { tag: "Work", text: "Full-stack work at Blackhawk Network." },
    ],
  },
  {
    year: "[Year]",
    entries: [
      { tag: "Study", text: "Bachelor's in Computer Science, University of New Hampshire." },
      { tag: "Study", text: "Google UX Design certificate, Coursera." },
    ],
  },
];
