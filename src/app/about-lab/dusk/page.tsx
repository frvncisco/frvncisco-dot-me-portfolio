import { PhotoCarousel } from "@/components/about/photo-carousel";
import { HeroDither } from "@/components/hero-dither";
import { HeroShade } from "@/components/hero-shade";
import { DATA } from "@/data/resume";
import type { Photo } from "@/lib/about-photos";
import { bio } from "../content";
import { CellLink, Eyebrow, gate, LabBar, labMetadata, SectionHead, TwoTone } from "../parts";

export function generateMetadata() {
  return labMetadata("Dusk");
}

// Lab-only list with the real portrait, to see the cards with a photo in them. /about keeps its own.
const PHOTOS: Photo[] = [
  {
    src: "/me.jpeg",
    alt: "Francisco smiling, in a striped collared shirt",
    caption: "[Caption: when and where this was taken]",
  },
  {},
  { caption: "[Caption: optional, up to two lines]" },
];

const SWATCHES = [
  "bg-foreground",
  "bg-muted-foreground",
  "bg-border",
  "bg-muted",
  "bg-dither",
  "bg-dusk-indigo",
  "bg-dusk-rose",
  "bg-dusk-amber",
];

// Wonder's feature cells: a small picture up top, a two-tone sentence at the bottom. The pictures
// are demonstrations, not controls, so they're hidden from assistive tech.
const CRAFT = [
  {
    lead: "I sweat the type.",
    rest: "Fraunces for the voice, Geist for the work, and a scale that holds from phone to desktop.",
    demo: (
      <div className="flex items-end gap-6">
        <span className="font-heading text-display">Aa</span>
        <span className="flex flex-col pb-2 text-small text-muted-foreground">
          <span>Geist Sans</span>
          <span className="font-mono">Geist Mono</span>
        </span>
      </div>
    ),
  },
  {
    lead: "Focus rings are features.",
    rest: "Someone on a keyboard should always know where they are.",
    demo: (
      <span className="inline-flex h-11 items-center border bg-background px-5 font-mono text-label outline-2 outline-offset-2 outline-ring outline-solid">
        Get in touch
      </span>
    ),
  },
  {
    lead: "Tokens over hex codes.",
    rest: "Every color on this site comes from one small set, in both themes.",
    demo: (
      <span className="flex">
        {SWATCHES.map((swatch) => (
          <span key={swatch} className={`size-8 border border-background ${swatch}`} />
        ))}
      </span>
    ),
  },
];

export default function DuskPage() {
  gate();
  return (
    <main>
      <LabBar current="dusk" />

      {/* The home page's hero, carried over. HeroShade keeps the words at 6.5:1 or better over the
          brightest dusk color, so everything on the dither is foreground. */}
      <div className="relative isolate flex min-h-[70svh] flex-col justify-end border-b px-5 pb-10 md:px-8">
        <HeroDither />
        <div className="relative flex flex-col gap-6">
          <HeroShade />
          <Eyebrow className="text-foreground">About · {DATA.location}</Eyebrow>
          <h1 className="max-w-[16ch] text-display">Hi, I&apos;m Francisco.</h1>
          <p className="max-w-[640px] text-lead">{bio[0]}</p>
        </div>
      </div>

      <section aria-label="Bio and photos" className="flex flex-col border-b xl:flex-row">
        <div className="flex flex-1 flex-col justify-between gap-10 px-5 py-8 md:px-8 xl:py-12">
          <p className="max-w-[640px] font-heading text-h2">
            <TwoTone
              lead="The shared layer is where I do my best work."
              rest="Design systems and components that help other engineers build consistent, accessible UI."
            />
          </p>
          <p className="max-w-[640px] text-lead text-muted-foreground">
            [Personal note: how you&apos;d describe yourself to a friend.]
          </p>
        </div>
        <PhotoCarousel
          photos={PHOTOS}
          className="border-t xl:w-[560px] xl:border-t-0 xl:border-l"
        />
      </section>

      <section aria-labelledby="craft" className="border-b">
        <SectionHead index="01" title="What I care about" id="craft" />
        <ul className="grid gap-px border-t bg-border md:grid-cols-3">
          {CRAFT.map((cell) => (
            <li key={cell.lead} className="flex flex-col bg-background">
              <div aria-hidden className="flex min-h-48 items-center justify-center px-5 py-10">
                {cell.demo}
              </div>
              <p className="px-5 pb-8 text-lead md:px-8">
                <TwoTone lead={cell.lead} rest={cell.rest} />
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="experience" className="border-b">
        <SectionHead index="02" title="Experience" id="experience" />
        <ol className="border-t">
          {DATA.work.map((job) => (
            <li
              key={job.company}
              className="flex flex-col gap-1 border-b px-5 py-6 last:border-b-0 md:flex-row md:items-baseline md:justify-between md:px-8"
            >
              <h3 className="text-h3">
                {job.title} <span className="text-muted-foreground">at {job.company}</span>
              </h3>
              <p className="font-mono text-label text-muted-foreground">
                {job.start} – {job.end}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-heading text-h1">Working on something careful?</p>
        <CellLink solid href="/about#contact">
          Get in touch
        </CellLink>
      </div>
    </main>
  );
}
