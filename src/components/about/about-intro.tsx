import { Icon } from "@/components/icons";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { DATA } from "@/data/resume";
import { RowCard } from "./row-card";

const { email, social } = DATA.contact;
const LINKS = [
  { label: "Email", icon: "email", href: `mailto:${email}` },
  { label: "LinkedIn", icon: "linkedin", href: social.LinkedIn },
  { label: "GitHub", icon: "github", href: social.GitHub },
  { label: "Instagram", icon: "instagram", href: social.Instagram },
] as const;

const dates = ({ start, end }: { start?: string; end?: string }) =>
  start ? `${start} – ${end ?? "Now"}` : end;

// The first tab is the open one.
const TABS = [
  {
    name: "Experience",
    rows: DATA.work.map((job) => ({
      shape: job.shape,
      logo: job.logo,
      title: job.title,
      detail: job.company,
      dates: dates(job),
      description: job.description,
    })),
  },
  {
    name: "Education",
    rows: DATA.education.map((course) => ({
      shape: course.shape,
      logo: course.logo,
      title: course.degree,
      detail: course.school,
      dates: dates(course),
      description: course.description,
    })),
  },
  {
    name: "Skills",
    rows: DATA.skills.map((group) => ({
      shape: group.shape,
      logo: group.logo,
      title: group.label,
      detail: group.items.join(", "),
    })),
  },
  {
    name: "Tools",
    rows: DATA.tools.map((tool) => ({
      shape: tool.shape,
      logo: tool.logo,
      title: tool.name,
      detail: tool.use,
    })),
  },
];

// Opens the About page, title included: who Francisco is on the left, the résumé in tabs on the
// right. Stacked below lg. There is no Contact page: the nav's button lands on the links.
export function AboutIntro() {
  return (
    <div className="grid gap-8 px-5 pt-8 pb-10 md:gap-12 md:px-8 md:pt-12 md:pb-16 lg:grid-cols-2 lg:gap-16">
      <div className="flex max-w-(--measure-sm) min-w-0 flex-col gap-4 text-body-lg">
        <h1 className="mb-2 text-display">About Francisco</h1>
        {DATA.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="text-body text-muted-foreground">
          <p>Outside of work, I&apos;m:</p>
          <ul className="mt-1 list-disc pl-5">
            {DATA.outsideOfWork.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <ul id="contact" className="mt-2 flex flex-wrap gap-2">
          {LINKS.map(({ label, icon, href }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                className="flex size-(--control-touch) items-center justify-center rounded-md bg-muted transition-colors hover:bg-surface-2 motion-reduce:transition-none forced-colors:border"
              >
                <Icon name={icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* From lg exactly as tall as the words beside it: h-0 keeps it from making the row taller. */}
      <Tabs defaultValue={TABS[0].name} className="lg:h-0 lg:min-h-full lg:pt-3">
        <TabsList aria-label="Background">
          {TABS.map(({ name }) => (
            <TabsTrigger key={name} value={name}>
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels>
          {TABS.map(({ name, rows }) => (
            <TabsContent key={name} value={name} className="lg:max-h-none">
              {rows.map((row) => (
                <RowCard key={row.title} {...row} />
              ))}
            </TabsContent>
          ))}
        </TabsPanels>
      </Tabs>
    </div>
  );
}
