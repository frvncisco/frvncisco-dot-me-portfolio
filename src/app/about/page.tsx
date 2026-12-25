import { AboutIntro } from "@/components/about/about-intro";
import { OutOfOffice } from "@/components/about/out-of-office";
import { ContentPage } from "@/components/content-page";
import { ThemeScope } from "@/components/theme-scope";
import { pageMetadata } from "@/lib/page-metadata";

const description = "Background, work experience, education, and skills.";

export const metadata = pageMetadata("About", description, "/about");

export default function AboutPage() {
  return (
    <ContentPage lines={false}>
      <ThemeScope />
      <AboutIntro />
      <OutOfOffice />
    </ContentPage>
  );
}
