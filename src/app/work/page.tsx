import { notFound } from "next/navigation";
import { CellGrid } from "@/components/cell-grid";
import { ContentPage } from "@/components/content-page";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { FEATURE_FLAGS } from "@/lib/flags";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Product work, design systems and side projects.";

export const metadata = pageMetadata("Work", description, "/work");

export default function WorkPage() {
  if (!FEATURE_FLAGS.work) {
    notFound();
  }

  return (
    <ContentPage>
      <PageHeader title="Work" subtitle={description} texture />
      <CellGrid columns={2}>
        {DATA.projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </CellGrid>
    </ContentPage>
  );
}
