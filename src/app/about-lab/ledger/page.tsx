import { PhotoCarousel } from "@/components/about/photo-carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { aboutPhotos } from "@/lib/about-photos";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { bio, faq, intro, offClock, toolkit } from "../content";
import {
  CellLink,
  Chip,
  DuskGlow,
  Eyebrow,
  gate,
  Hatch,
  LabBar,
  labMetadata,
  SectionHead,
  TwoTone,
} from "../parts";

export function generateMetadata() {
  return labMetadata("Ledger");
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function LedgerPage() {
  gate();
  return (
    <main>
      <LabBar current="ledger" />

      <div className="grid border-b lg:grid-cols-2">
        <div className="px-5 py-12 md:px-8 md:py-20 lg:border-r">
          <Eyebrow>About · {DATA.location}</Eyebrow>
          <h1 className="mt-6 max-w-[18ch] text-display">
            <TwoTone {...intro} />
          </h1>
        </div>
        <div className="flex flex-col justify-end gap-8 border-t px-5 py-12 md:px-8 lg:border-t-0">
          <p className="max-w-[640px] text-lead text-muted-foreground">{bio[0]}</p>
          <div className="flex flex-wrap gap-3">
            <CellLink solid href="/about#contact">
              Get in touch
            </CellLink>
            <CellLink href="#experience">Experience</CellLink>
          </div>
        </div>
      </div>

      <section aria-label="Bio and photos" className="flex flex-col border-b xl:flex-row">
        <div className="flex flex-1 flex-col gap-10 px-5 py-8 md:px-8 xl:py-12">
          <p className="max-w-[640px] text-lead">{bio[1]}</p>
          <div className="max-w-[640px]">
            <Eyebrow className="mb-3">Off the clock</Eyebrow>
            <ul className="border-b">
              {offClock.map((item) => (
                <li key={item} className="border-t py-2 text-body">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <PhotoCarousel
          photos={aboutPhotos}
          className="border-t xl:w-[560px] xl:border-t-0 xl:border-l"
        />
      </section>

      <section aria-labelledby="experience" className="border-b">
        <SectionHead index="01" title="Experience" id="experience" />
        <ol>
          {DATA.work.map((job) => (
            <li key={job.company} className="grid border-t md:grid-cols-[18rem_1fr]">
              <div className="flex flex-col gap-1 px-5 pt-6 md:border-r md:px-8 md:py-8">
                <p className="font-mono text-label">{job.company}</p>
                <p className="font-mono text-label text-muted-foreground">
                  {job.start} – {job.end}
                </p>
              </div>
              <div className="flex flex-col gap-2 px-5 pt-3 pb-6 md:px-8 md:py-8">
                <h3 className="text-h3">{job.title}</h3>
                <p className="max-w-[640px] text-body text-muted-foreground">
                  [One line on what you built and who it helped.]
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="toolkit" className="border-b">
        <SectionHead index="02" title="Toolkit" id="toolkit" />
        {/* gap-px over the border color draws the hairlines between cells. */}
        <div className="grid gap-px border-t bg-border md:grid-cols-3">
          {toolkit.map((group, i) => (
            <div
              key={group.title}
              className="flex flex-col gap-4 bg-background px-5 py-8 md:min-h-56 md:px-8"
            >
              <Eyebrow aria-hidden>{pad(i + 1)}</Eyebrow>
              <h3 className="text-h3">{group.title}</h3>
              <ul className="mt-auto flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Hatch className="h-10 border-b md:h-16" />

      <section aria-labelledby="questions" className="grid border-b lg:grid-cols-2">
        <div className="px-5 py-12 md:px-8 md:py-16 lg:border-r">
          <Eyebrow aria-hidden>03</Eyebrow>
          <h2 id="questions" className="mt-2 text-h2">
            Questions people ask
          </h2>
          <p className="mt-4 text-body text-muted-foreground">
            Something else on your mind?{" "}
            <Link href="/about#contact" className="text-foreground underline underline-offset-4">
              Ask me
            </Link>
            .
          </p>
        </div>
        <Accordion type="single" collapsible className="border-t lg:border-t-0">
          {faq.map((item, i) => (
            <AccordionItem key={item.q} value={`q${i}`} className="last:border-b-0">
              <AccordionTrigger className="gap-4 px-5 py-5 text-body hover:bg-muted hover:no-underline md:px-8">
                {item.q}
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200"
                />
              </AccordionTrigger>
              <AccordionContent className="max-w-[640px] px-5 text-body text-muted-foreground md:px-8">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section aria-labelledby="cta" className="relative overflow-hidden">
        <DuskGlow />
        <div className="relative flex flex-col gap-8 px-5 py-16 md:px-8 md:py-24 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="cta" className="max-w-[14ch] text-h1">
            Let&apos;s build something careful.
          </h2>
          <CellLink solid href="/about#contact">
            Get in touch
          </CellLink>
        </div>
      </section>
    </main>
  );
}
