import { PhotoCard } from "@/components/about/photo-card";
import { DATA } from "@/data/resume";
import { bio, facts } from "../content";
import { Eyebrow, gate, LabBar, labMetadata, Ruler, SectionHead } from "../parts";

export function generateMetadata() {
  return labMetadata("Spec sheet");
}

const STATUS: [label: string, value: string][] = [
  ["Status", "Stable"],
  ["Version", "7.0"],
  ["Since", "[Year you started]"],
  ["Maintainer", DATA.name],
];

// Numbered callouts on the portrait, as on a component's anatomy diagram. Positions are percent of
// the photo.
const ANATOMY = [
  {
    n: 1,
    at: "top-[18%] left-[30%]",
    name: "Engineer",
    note: "About 7 years of React and TypeScript.",
  },
  {
    n: 2,
    at: "top-[60%] left-[64%]",
    name: "Systems thinker",
    note: "Builds the components others build on.",
  },
  { n: 3, at: "top-[74%] left-[22%]", name: "Karaoke regular", note: "[Your go-to song.]" },
];

const PROPS: [prop: string, type: string, value: string, note: string][] = [
  ["role", "string", '"Software engineer"', "Frontend first, full stack when needed."],
  ["focus", '"design-systems" | "a11y"', '"design-systems"', "Both, honestly."],
  ["stack", "string[]", '["React", "TypeScript"]', "Plus Next.js and Tailwind."],
  ["location", "string", `"${DATA.location}"`, "Eastern time."],
  ["available", "boolean", "[true]", "[Say whether you're open to roles.]"],
];

const GUIDANCE = [
  { kind: "Do", text: "Ask me about design tokens, focus states and component APIs." },
  { kind: "Do", text: "Send me the weird accessibility bug nobody wants." },
  { kind: "Don't", text: "Ask me to pick between tabs and spaces. Prettier decides." },
  { kind: "Don't", text: "[Something you'd rather not do, in a light tone.]" },
];

const CHANGELOG = [
  {
    version: "7.0",
    date: "2026",
    title: "Rebuilt this site",
    body: "Started heyfrancisco.me over, designed in Penpot, built in the open.",
  },
  { version: "6.0", date: "[Year]", title: "[A milestone]", body: "[One line about it.]" },
  {
    version: "5.0",
    date: DATA.work[0].start,
    title: `Joined ${DATA.work[0].company}`,
    body: `${DATA.work[0].title}, ${DATA.work[0].start} to ${DATA.work[0].end}.`,
  },
];

export default function SpecPage() {
  gate();
  return (
    <main>
      <LabBar current="spec" />

      <div className="grid border-b lg:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-4 px-5 py-10 md:px-8 md:py-16">
          <Eyebrow>Component · People / Francisco</Eyebrow>
          <h1 className="text-display">About</h1>
          <p className="max-w-[640px] text-lead text-muted-foreground">{bio[0]}</p>
        </div>
        <dl className="grid grid-cols-2 gap-px border-t bg-border lg:w-[28rem] lg:grid-cols-1 lg:border-t-0 lg:border-l">
          {STATUS.map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1 bg-background px-5 py-4 md:px-8">
              <dt className="font-mono text-label text-muted-foreground">{label}</dt>
              <dd className="text-body">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Ruler className="border-b" />

      <section aria-labelledby="anatomy" className="border-b">
        <SectionHead index="01" title="Anatomy" id="anatomy" />
        <div className="grid border-t lg:grid-cols-2">
          <div className="flex justify-center bg-muted px-5 py-10 md:px-8 lg:border-r">
            <div className="relative">
              <PhotoCard className="bg-background" />
              {ANATOMY.map((a) => (
                <span
                  key={a.n}
                  aria-hidden
                  className={`absolute ${a.at} flex size-7 items-center justify-center bg-ring font-mono text-meta text-background`}
                >
                  {a.n}
                </span>
              ))}
            </div>
          </div>
          <ol className="flex flex-col">
            {ANATOMY.map((a) => (
              <li key={a.n} className="flex gap-4 border-b px-5 py-6 last:border-b-0 md:px-8">
                <span className="flex size-7 shrink-0 items-center justify-center border font-mono text-meta">
                  {a.n}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-h3">{a.name}</h3>
                  <p className="text-body text-muted-foreground">{a.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="props" className="border-b">
        <SectionHead index="02" title="Props" id="props" />
        <Eyebrow className="px-5 pb-3 md:hidden">Scroll sideways for all columns</Eyebrow>
        {/* Scrolls sideways on phones; focusable so keyboard users can scroll it too. */}
        <div
          role="region"
          aria-label="Props table"
          tabIndex={0}
          className="overflow-x-auto border-t focus-visible:-outline-offset-2"
        >
          <table className="w-full min-w-[44rem] text-left">
            <thead className="font-mono text-label text-muted-foreground">
              <tr className="border-b">
                <th scope="col" className="px-5 py-3 font-normal md:px-8">
                  Prop
                </th>
                <th scope="col" className="px-4 py-3 font-normal">
                  Type
                </th>
                <th scope="col" className="px-4 py-3 font-normal">
                  Value
                </th>
                <th scope="col" className="px-4 py-3 font-normal md:pr-8">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {PROPS.map(([prop, type, value, note]) => (
                <tr key={prop} className="border-b last:border-b-0">
                  <th scope="row" className="px-5 py-4 font-mono text-code font-normal md:px-8">
                    {prop}
                  </th>
                  <td className="px-4 py-4 font-mono text-code text-muted-foreground">{type}</td>
                  <td className="px-4 py-4 font-mono text-code">{value}</td>
                  <td className="px-4 py-4 text-small text-muted-foreground md:pr-8">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="usage" className="border-b">
        <SectionHead index="03" title="Usage" id="usage" />
        <ul className="grid gap-px border-t bg-border md:grid-cols-2">
          {GUIDANCE.map((g) => (
            <li key={g.text} className="flex flex-col gap-3 bg-background px-5 py-8 md:px-8">
              <p className="flex items-center gap-2 font-mono text-label">
                {/* The word carries the meaning; the mark only repeats it. */}
                <span
                  aria-hidden
                  className={
                    g.kind === "Do" ? "size-2.5 bg-ring" : "size-2.5 border border-foreground"
                  }
                />
                {g.kind}
              </p>
              <p className="max-w-[48ch] text-lead">{g.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="changelog" className="border-b">
        <SectionHead index="04" title="Changelog" id="changelog" />
        <ol className="grid gap-px border-t bg-border md:grid-cols-3">
          {CHANGELOG.map((c) => (
            <li key={c.version} className="flex flex-col gap-3 bg-background px-5 py-8 md:px-8">
              <Eyebrow>
                v{c.version} · {c.date}
              </Eyebrow>
              <h3 className="text-h3">{c.title}</h3>
              <p className="text-body text-muted-foreground">{c.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="facts" className="px-5 py-12 md:px-8">
        <h2 id="facts" className="text-h2">
          Quick facts
        </h2>
        <dl className="mt-6 grid border-t sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([term, detail]) => (
            <div key={term} className="flex flex-col gap-1 border-b py-4 sm:pr-6">
              <dt className="font-mono text-label text-muted-foreground">{term}</dt>
              <dd className="text-body">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
