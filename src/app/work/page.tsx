import { CellGrid } from "@/components/cell-grid";
import { ContentPage } from "@/components/content-page";
import { Icon } from "@/components/icons";
import { OutLink } from "@/components/out-link";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { FEATURE_FLAGS } from "@/lib/flags";
import { pageMetadata } from "@/lib/page-metadata";

const description = FEATURE_FLAGS.work
  ? "Product work, design systems and side projects."
  : "Coming soon.";

export const metadata = pageMetadata("Work", description, "/work");

export default function WorkPage() {
  // Until the projects are ready, the page only says that more is coming.
  if (!FEATURE_FLAGS.work) {
    return (
      <ContentPage lines={false}>
        <PageHeader
          title="Coming soon"
          subtitle="I’m still working out what goes here."
          texture
          art="sheen"
          fill
          actions={
            <Button asChild size="lg">
              <OutLink href={DATA.contact.social.GitHub}>
                <Icon name="github" />
                See my GitHub
              </OutLink>
            </Button>
          }
        />
      </ContentPage>
    );
  }

  return (
    <ContentPage>
      <PageHeader title="Work" subtitle={description} texture overlap />
      <div className="over-art bg-background">
        <CellGrid columns={2}>
          {DATA.projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </CellGrid>
      </div>
    </ContentPage>
  );
}
