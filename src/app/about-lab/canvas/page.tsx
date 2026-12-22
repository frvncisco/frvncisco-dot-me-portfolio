import { PhotoCard } from "@/components/about/photo-card";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { bio, facts, offClock, toolkit } from "../content";
import { Chip, Eyebrow, gate, LabBar, labMetadata, Ruler } from "../parts";

export function generateMetadata() {
  return labMetadata("Canvas");
}

const LAYERS = [
  { id: "experience", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "off-clock", label: "Off the clock" },
];

// A frame on the canvas: its name above it, as Penpot and Wonder label frames.
function Frame({
  name,
  size,
  selected,
  className,
  children,
}: {
  name: string;
  size: string;
  selected?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <p aria-hidden className="flex justify-between font-mono text-meta text-muted-foreground">
        <span>{name}</span>
        <span>{size}</span>
      </p>
      <div className={cn("relative border bg-background", selected && "outline outline-ring")}>
        {children}
        {selected && <Handles />}
      </div>
    </div>
  );
}

// Selection handles on the four corners. Decoration only.
function Handles() {
  const corner = "absolute size-2 border border-ring bg-background";
  return (
    <span aria-hidden>
      <span className={cn(corner, "-top-1 -left-1")} />
      <span className={cn(corner, "-top-1 -right-1")} />
      <span className={cn(corner, "-bottom-1 -left-1")} />
      <span className={cn(corner, "-right-1 -bottom-1")} />
    </span>
  );
}

export default function CanvasPage() {
  gate();
  return (
    <main>
      <LabBar current="canvas" />

      {/* The canvas: a dot grid in the border color, with frames laid on it. */}
      <div className="border-b">
        <Ruler className="border-b" />
        <div className="grid gap-x-8 gap-y-12 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:px-16 lg:py-24">
          <Frame name="About / Intro" size="Fill × Hug" selected>
            <div className="flex flex-col gap-6 p-6 md:p-10">
              <Eyebrow>Hello</Eyebrow>
              <h1 className="text-display">I&apos;m Francisco.</h1>
              {bio.map((line) => (
                <p key={line} className="max-w-[640px] text-lead text-muted-foreground">
                  {line}
                </p>
              ))}
            </div>
            {/* The dimension tag Penpot shows under a selection. */}
            <p
              aria-hidden
              className="absolute -bottom-7 left-1/2 -translate-x-1/2 bg-ring px-2 py-0.5 font-mono text-meta whitespace-nowrap text-background"
            >
              640 × Hug
            </p>
          </Frame>

          {/* Portrait spans both rows on the right; facts sit under the intro. */}
          <Frame
            name="About / Portrait"
            size="400 × 420"
            className="lg:col-start-2 lg:row-span-2 lg:mt-24"
          >
            <div className="relative p-4">
              <PhotoCard className="w-full" caption="[Caption: where this was taken]" />
              {/* A comment pin, as on a design canvas. */}
              <div className="absolute top-8 right-8 flex items-start gap-2">
                <span className="max-w-48 border bg-background px-3 py-2 text-small">
                  [Comment: a line about the photo, in your voice.]
                </span>
                <span
                  aria-hidden
                  className="flex size-7 shrink-0 items-center justify-center bg-foreground font-mono text-meta text-background"
                >
                  {DATA.initials}
                </span>
              </div>
            </div>
          </Frame>

          <Frame name="About / Facts" size="Auto layout" className="lg:col-start-1 lg:row-start-2">
            <dl className="divide-y">
              {facts.map(([term, detail]) => (
                <div key={term} className="grid grid-cols-[8rem_1fr] gap-4 px-4 py-3">
                  <dt className="font-mono text-label text-muted-foreground">{term}</dt>
                  <dd className="text-body">{detail}</dd>
                </div>
              ))}
            </dl>
          </Frame>
        </div>
      </div>

      {/* Layers panel beside the content, as in a design tool. */}
      <div className="lg:grid lg:grid-cols-[18rem_1fr]">
        <nav aria-label="Layers" className="border-b lg:border-r lg:border-b-0">
          <div className="lg:sticky lg:top-[73px]">
            <Eyebrow className="px-5 pt-6 pb-3 md:px-8">Layers</Eyebrow>
            <ul className="pb-4 font-mono text-label">
              {LAYERS.map((layer) => (
                <li key={layer.id}>
                  <a
                    href={`#${layer.id}`}
                    className="flex h-11 items-center gap-3 px-5 hover:bg-muted md:px-8"
                  >
                    <span aria-hidden className="size-2.5 border border-muted-foreground" />
                    {layer.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div>
          <section aria-labelledby="experience" className="border-b px-5 py-12 md:px-8">
            <h2 id="experience" className="text-h2">
              Experience
            </h2>
            <ol className="mt-6 border-b">
              {DATA.work.map((job) => (
                <li
                  key={job.company}
                  className="flex flex-col gap-1 border-t py-4 md:flex-row md:items-baseline md:justify-between md:gap-6"
                >
                  <div>
                    <h3 className="text-h3">{job.title}</h3>
                    <p className="text-body text-muted-foreground">{job.company}</p>
                  </div>
                  <p className="font-mono text-label text-muted-foreground">
                    {job.start} – {job.end}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="toolkit" className="border-b px-5 py-12 md:px-8">
            <h2 id="toolkit" className="text-h2">
              Toolkit
            </h2>
            <div className="mt-6 flex flex-col gap-6">
              {toolkit.map((group) => (
                <div key={group.title} className="flex flex-col gap-3">
                  <h3 className="text-h4">{group.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="off-clock" className="px-5 py-12 md:px-8">
            <h2 id="off-clock" className="text-h2">
              Off the clock
            </h2>
            <ul className="mt-6 grid gap-px border bg-border sm:grid-cols-2">
              {offClock.map((item) => (
                <li key={item} className="bg-background px-4 py-6 text-body">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
