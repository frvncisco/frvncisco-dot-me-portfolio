import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/about-intro";
import { PhotoRow } from "@/components/about/photo-row";
import { ContentPage } from "@/components/content-page";
import { aboutPhotos } from "@/lib/about-photos";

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

export default function AboutPage() {
  return (
    <ContentPage lines={false}>
      <AboutIntro />
      <PhotoRow photos={aboutPhotos} />
    </ContentPage>
  );
}
