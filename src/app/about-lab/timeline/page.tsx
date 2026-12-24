import { AboutBioRow } from "@/components/about/about-bio-row";
import { facts, intro, timeline } from "../content";
import { CellLink, Eyebrow, gate, LabBar, labMetadata, TwoTone } from "../parts";

export function generateMetadata() {
  return labMetadata("Timeline");
}

export default function TimelinePage() {
  gate();
  return (
    <main>
      <LabBar current="timeline" />

      <div className="flex flex-col gap-6 border-b px-5 py-12 md:px-8 md:py-16">
        <h1 className="text-display">About me</h1>
        <p className="max-w-[36ch] font-heading text-h2">
          <TwoTone {...intro} />
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-px border-b bg-border md:grid-cols-3 xl:grid-cols-6">
        {facts.map(([term, detail]) => (
          <div key={term} className="flex flex-col gap-1 bg-background px-5 py-4 md:px-8">
            <dt className="font-mono text-label text-muted-foreground">{term}</dt>
            <dd className="text-body">{detail}</dd>
          </div>
        ))}
      </dl>

      {/* The bio row as built, so this variant only changes what comes after it. */}
      <div className="border-b">
        <AboutBioRow />
      </div>

      <section aria-labelledby="log">
        <div className="flex items-end justify-between gap-4 px-5 pt-12 pb-6 md:px-8 md:pt-16">
          <h2 id="log" className="text-h2">
            Log
          </h2>
          <Eyebrow>Newest first</Eyebrow>
        </div>
        <ol className="border-t">
          {timeline.map((year) => (
            <li key={year.year} className="grid border-b md:grid-cols-[12rem_1fr]">
              <div className="px-5 pt-6 md:border-r md:px-8 md:py-8">
                {/* Stays in view while its entries scroll past, below the sticky nav. */}
                <h3 className="font-heading text-h2 md:sticky md:top-(--nav-offset)">
                  {year.year}
                </h3>
              </div>
              <ul className="flex flex-col px-5 pt-2 pb-6 md:px-8 md:py-8">
                {year.entries.map((entry) => (
                  <li
                    key={entry.text}
                    className="flex flex-col gap-2 border-b py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6"
                  >
                    <span className="w-16 shrink-0 font-mono text-label text-muted-foreground">
                      {entry.tag}
                    </span>
                    <span className="text-lead max-w-[640px]">{entry.text}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="flex flex-col items-start gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="text-lead text-muted-foreground">
            The next entry is up to you. <span className="text-foreground">Say hello.</span>
          </p>
          <CellLink href="/about#contact">Contact</CellLink>
        </div>
      </section>
    </main>
  );
}
