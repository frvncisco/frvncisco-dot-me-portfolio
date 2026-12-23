import type { Metadata } from "next";
import { CellGrid } from "@/components/cell-grid";
import { ContentPage } from "@/components/content-page";
import { HistoryItem } from "@/components/history-item";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { SkillsList } from "@/components/skills-list";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";

const description = "Background, work experience, education, and skills.";

export const metadata: Metadata = {
  title: "About",
  description,
  openGraph: {
    title: "About",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "About",
    description,
  },
};

const dates = ({ start, end }: { start?: string; end?: string }) =>
  start ? `${start} – ${end ?? "Now"}` : end;

export default function AboutPage() {
  return (
    <ContentPage>
      <PageHeader title="About" reading texture />
      <CellGrid>
        {/* There is no Contact page: Home's button lands here. */}
        <Section
          title="Bio"
          id="contact"
          prose
          actions={
            <Button asChild variant="primary" size="lg" arrow>
              <a href={`mailto:${DATA.contact.email}`}>Email me</a>
            </Button>
          }
        >
          {DATA.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Section>
        <Section title="Experience">
          {DATA.work.map((job) => (
            <HistoryItem
              key={job.company}
              icon="work"
              title={job.title}
              org={job.company}
              dates={dates(job)}
              description={job.description}
              logo={job.logo}
            />
          ))}
        </Section>
        <Section title="Education">
          {DATA.education.map((course) => (
            <HistoryItem
              key={course.school}
              icon="education"
              title={course.degree}
              org={course.school}
              dates={dates(course)}
              description={course.description}
              logo={course.logo}
            />
          ))}
        </Section>
        <Section title="Skills & tools">
          <SkillsList groups={DATA.skills} />
        </Section>
      </CellGrid>
    </ContentPage>
  );
}
