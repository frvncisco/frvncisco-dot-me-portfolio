import { PhotoCard } from "@/components/about/photo-card";
import { aboutPhotos } from "@/lib/about-photos";
import { bio, principles, roadmap } from "../content";
import {
  CellLink,
  DuskGlow,
  Eyebrow,
  gate,
  Hatch,
  LabBar,
  labMetadata,
  SectionHead,
} from "../parts";

export function generateMetadata() {
  return labMetadata("Manifesto");
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function ManifestoPage() {
  gate();
  return (
    <main>
      <LabBar current="manifesto" />

      {/* Hatched gutters frame the statement from lg, like Wonder's page edges. */}
      <div className="grid border-b lg:grid-cols-[4rem_1fr_4rem]">
        <Hatch className="hidden border-r lg:block" />
        <div className="flex flex-col gap-10 px-5 py-16 md:px-8 md:py-24 lg:px-12">
          <Eyebrow>About</Eyebrow>
          <h1 className="max-w-[22ch] text-display">
            I care about the parts of an interface{" "}
            <span className="text-muted-foreground">
              most people only notice when they&apos;re missing.
            </span>
          </h1>
          <div className="grid max-w-[1100px] gap-6 md:grid-cols-2 md:gap-8">
            {bio.map((line) => (
              <p key={line} className="text-body-lg text-muted-foreground">
                {line}
              </p>
            ))}
          </div>
        </div>
        <Hatch className="hidden border-l lg:block" />
      </div>

      <section aria-label="Photos" className="border-b">
        <ul className="grid gap-px bg-border md:grid-cols-3">
          {aboutPhotos.map((photo, i) => (
            <li key={i} className="bg-background p-5 md:p-8">
              <PhotoCard {...photo} className="w-full" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="principles" className="border-b">
        <SectionHead index="01" title="How I work" id="principles" />
        <ol className="grid gap-px border-t bg-border md:grid-cols-2">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="flex flex-col gap-4 bg-background px-5 py-10 md:min-h-72 md:px-8 md:py-12"
            >
              <span aria-hidden className="font-heading text-h2 text-muted-foreground">
                {pad(i + 1)}
              </span>
              <h3 className="mt-6 text-h3">{p.title}</h3>
              <p className="max-w-[48ch] text-body text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="roadmap" className="border-b">
        <SectionHead index="02" title="Roadmap" id="roadmap" />
        <div className="grid gap-px border-t bg-border md:grid-cols-3">
          {roadmap.map((col) => (
            <div key={col.when} className="flex flex-col gap-4 bg-background px-5 py-8 md:px-8">
              <h3 className="flex items-center gap-2 font-mono text-label">
                {col.when === "Now" && <span aria-hidden className="size-2 bg-ring" />}
                {col.when}
              </h3>
              <ul className="flex flex-col border-t">
                {col.items.map((item) => (
                  <li key={item} className="border-b py-3 text-body">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="hello" className="relative overflow-hidden">
        <DuskGlow />
        <div className="relative flex flex-col items-start gap-8 px-5 py-20 md:px-8 md:py-32">
          <h2 id="hello" className="text-display">
            Say hello.
          </h2>
          <CellLink solid href="/about#contact">
            Contact
          </CellLink>
        </div>
      </section>
    </main>
  );
}
