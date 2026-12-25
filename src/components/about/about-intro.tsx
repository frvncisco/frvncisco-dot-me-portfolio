import { Icon } from "@/components/icons";
import { OutLink } from "@/components/out-link";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { RowCard } from "./row-card";

const { nextJob } = DATA;
const { email, resume, social } = DATA.contact;
// The first two show their labels, and email is the one to press, so it has the primary color.
const LINKS = [
  { label: "Email", icon: "email", href: `mailto:${email}`, showLabel: true },
  { label: "Resume", icon: "resume", href: resume, showLabel: true },
  { label: "LinkedIn", icon: "linkedin", href: social.LinkedIn, showLabel: false },
  { label: "GitHub", icon: "github", href: social.GitHub, showLabel: false },
] as const;

const dates = ({ start, end }: { start?: string; end?: string }) =>
  start ? `${start}–${end ?? "Now"}` : end;

// The first tab is the open one.
const TABS = [
  {
    name: "Experience",
    rows: [
      ...(nextJob
        ? [
            {
              isOpen: true,
              shape: nextJob.shape,
              title: nextJob.company,
              href: `mailto:${email}`,
              role: nextJob.title,
              dates: nextJob.when,
              description: nextJob.description,
            },
          ]
        : []),
      ...DATA.work.map((job) => ({
        shape: job.shape,
        logo: job.logo,
        title: job.company,
        href: job.url,
        role: job.title,
        dates: dates(job),
        description: job.description,
      })),
    ],
  },
  {
    name: "Education",
    rows: DATA.education.map((course) => ({
      shape: course.shape,
      logo: course.logo,
      title: course.school,
      href: course.url,
      dates: dates(course),
      description: course.degree,
    })),
  },
  {
    name: "Skills",
    rows: DATA.skills.map((group) => ({
      shape: group.shape,
      logo: group.logo,
      title: group.label,
      description: group.items.join(", "),
    })),
  },
  {
    name: "Tools",
    rows: DATA.tools.map((tool) => ({
      shape: tool.shape,
      logo: tool.logo,
      title: tool.name,
      description: tool.use,
    })),
  },
];

// Opens the About page: the title on its own row, then who Francisco is on the left and the résumé in
// tabs on the right, level at the top. Stacked below lg. There is no Contact page: the nav's button leads here.
export function AboutIntro() {
  return (
    <div className="px-5 pt-8 pb-10 md:px-8 md:pt-12 md:pb-16">
      <h1 className="mb-6 text-display-2xl md:mb-8">About Francisco</h1>
      <div className="grid gap-8 md:gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex max-w-(--measure-sm) min-w-0 flex-col gap-4 text-body-lg">
          {DATA.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {/* On the narrowest phones the labelled links share a first row, so no icon is left alone. */}
          <ul id="contact" className="mt-2 flex flex-wrap gap-2">
            {LINKS.map(({ label, icon, href, showLabel }) => (
              <li
                key={label}
                className={showLabel ? "max-[359px]:basis-[calc(50%-var(--spacing))]" : undefined}
              >
                <OutLink
                  href={href}
                  aria-label={showLabel ? undefined : label}
                  title={showLabel ? undefined : label}
                  className={cn(
                    "flex min-h-(--control-touch) min-w-(--control-touch) items-center justify-center gap-2 rounded-md bg-muted px-3 text-button-sm transition-colors hover:bg-surface-2 motion-reduce:transition-none forced-colors:border",
                    icon === "email" &&
                      "bg-primary text-primary-foreground hover:bg-primary-hover forced-colors:border-2",
                  )}
                >
                  <Icon name={icon} />
                  {showLabel && label}
                </OutLink>
              </li>
            ))}
          </ul>
        </div>
        <Tabs defaultValue={TABS[0].name}>
          <TabsList aria-label="Background">
            {TABS.map(({ name }) => (
              <TabsTrigger key={name} value={name}>
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsPanels>
            {TABS.map(({ name, rows }) => (
              <TabsContent key={name} value={name}>
                {rows.map((row, index) => (
                  // The lists never change, and one company can come twice.
                  <RowCard key={index} {...row} />
                ))}
              </TabsContent>
            ))}
          </TabsPanels>
        </Tabs>
      </div>
    </div>
  );
}
