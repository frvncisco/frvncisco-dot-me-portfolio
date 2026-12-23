import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CellGrid } from "@/components/cell-grid";
import { ContentPage } from "@/components/content-page";
import { PageHeader } from "@/components/page-header";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { FEATURE_FLAGS } from "@/lib/flags";

const description = "Product work, design systems and side projects.";

export const metadata: Metadata = {
  title: "Work",
  description,
  openGraph: {
    title: "Work",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Work",
    description,
  },
};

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
