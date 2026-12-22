import { aboutPhotos } from "@/lib/about-photos";
import { PhotoCarousel } from "./photo-carousel";

// Goes outside <Container>, like PageHeader, so its rules meet the shell's side borders. Stacked
// below xl (1280px). Padding steps up at md like the rest of the page, so the bio lines up with
// the page header at every width.
export function AboutBioRow() {
  return (
    <div className="flex flex-col border-b xl:min-h-[560px] xl:flex-row">
      <div className="flex flex-1 flex-col gap-6 px-5 py-8 md:px-8 xl:py-12">
        <p className="max-w-[640px] text-lead">
          I&apos;m a software engineer in Atlanta. I&apos;ve spent about 7 years building web
          applications, and these days that mostly means React and TypeScript.
        </p>
        <p className="max-w-[640px] text-lead">
          The part I&apos;m most drawn to is the shared layer: design systems and components that
          help other engineers build consistent, accessible UI.
        </p>
        <p className="max-w-[640px] text-lead text-muted-foreground">
          [Personal note: how you&apos;d describe yourself to a friend. Hobbies, what you&apos;re
          curious about.]
        </p>
      </div>
      <PhotoCarousel
        photos={aboutPhotos}
        className="border-t xl:w-[560px] xl:border-t-0 xl:border-l"
      />
    </div>
  );
}
