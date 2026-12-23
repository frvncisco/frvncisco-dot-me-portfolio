import Link from "next/link";
import { ContentPage } from "@/components/content-page";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <ContentPage>
      <PageHeader
        title="Page not found"
        subtitle="The page you’re looking for doesn’t exist or may have been moved."
        texture
        actions={
          <Button asChild variant="primary" size="lg" arrow>
            <Link href="/">Go to Home</Link>
          </Button>
        }
      />
    </ContentPage>
  );
}
