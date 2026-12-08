import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import ProjectsSection from "@/components/section/projects-section";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURE_FLAGS } from "@/lib/flags";

const description = "Projects I've built.";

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
    <main>
      <PageHeader title="Work" />
      <Container>
        <ProjectsSection />
      </Container>
    </main>
  );
}
