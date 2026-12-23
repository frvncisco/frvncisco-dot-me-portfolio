import { Actions } from "@/components/actions";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { aboutPhotos } from "@/lib/about-photos";
import { PhotoCarousel } from "./photo-carousel";

// A full-width cell: goes inside a CellGrid, which draws the lines around it. Stacked below xl
// (1280px). Padding steps up at md like PageHeader's, so the bio lines up with the page title at
// every width. There is no Contact page: Home's button lands here.
export function AboutBioRow() {
  return (
    <section
      id="contact"
      aria-labelledby="bio-heading"
      className="flex min-w-0 flex-col bg-background xl:min-h-[560px] xl:flex-row"
    >
      <div className="flex flex-1 flex-col gap-6 px-5 py-8 md:px-8 xl:py-12">
        <h2 id="bio-heading" className="text-h2">
          Bio
        </h2>
        {DATA.bio.map((paragraph) => (
          <p key={paragraph} className="max-w-(--measure) text-lead">
            {paragraph}
          </p>
        ))}
        {/* Placeholder until the personal note is written; then add it to DATA.bio and drop this. */}
        <p className="max-w-(--measure) text-lead text-muted-foreground">
          [Personal note: how you&apos;d describe yourself to a friend. Hobbies, what you&apos;re
          curious about.]
        </p>
        <Actions>
          <Button asChild variant="primary" size="lg" arrow>
            <a href={`mailto:${DATA.contact.email}`}>Email me</a>
          </Button>
        </Actions>
      </div>
      <PhotoCarousel
        photos={aboutPhotos}
        className="border-t xl:w-[560px] xl:border-t-0 xl:border-l"
      />
    </section>
  );
}
