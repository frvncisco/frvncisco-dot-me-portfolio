import { PageHeader } from "@/components/page-header";
import Link from "next/link";
import { Eyebrow, gate, labMetadata, VARIANTS } from "./parts";

export function generateMetadata() {
  return labMetadata("index");
}

export default function AboutLabPage() {
  gate();
  return (
    <main>
      <PageHeader title="About lab" />
      {/* Each cell draws its own right and bottom rules, so a short last row leaves plain cells.
          -mr-px tucks the last column's rule under the shell's side border. */}
      <ul className="grid md:-mr-px md:grid-cols-2 xl:grid-cols-3">
        {[
          { slug: "", name: "Current", thesis: "The page as built so far, unchanged." },
          ...VARIANTS,
        ].map((v, i) => (
          <li key={v.slug} className="border-b md:border-r">
            <Link
              href={v.slug ? `/about-lab/${v.slug}` : "/about"}
              className="flex h-full min-h-48 flex-col gap-3 px-5 py-8 transition-colors hover:bg-muted md:px-8"
            >
              <Eyebrow>{String(i).padStart(2, "0")}</Eyebrow>
              <span className="font-heading text-h2">{v.name}</span>
              <span className="text-small text-muted-foreground">{v.thesis}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
