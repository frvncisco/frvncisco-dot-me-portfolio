import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/about-intro";
import { OutOfOffice } from "@/components/about/out-of-office";
import { ContentPage } from "@/components/content-page";
import { ThemeScope } from "@/components/theme-scope";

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
      <ThemeScope />
      <AboutIntro />
      <OutOfOffice />
    </ContentPage>
  );
}
