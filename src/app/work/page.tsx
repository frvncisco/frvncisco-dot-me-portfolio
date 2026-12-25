import { ContentPage } from "@/components/content-page";
import { Icon } from "@/components/icons";
import { OutLink } from "@/components/out-link";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("Work", "Coming soon.", "/work");

// Only says that more is coming, until there is something to show.
export default function WorkPage() {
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
