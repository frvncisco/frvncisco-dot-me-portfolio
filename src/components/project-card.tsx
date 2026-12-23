import Link from "next/link";
import { ProjectImage } from "@/components/project-image";
import { cn } from "@/lib/utils";

export type Project = {
  title: string;
  /** Kind of work and year, such as "Side project · 2026". */
  meta?: string;
  description?: string;
  /** Leave out until there is a page: a card must not link nowhere. */
  href?: string;
  image?: string;
  /** What the image shows. Empty when it adds nothing to the title. */
  alt?: string;
  /** Fills the whole row, with a wider image. */
  featured?: boolean;
};

// A cell of a two-column CellGrid.
export function ProjectCard({
  title,
  meta,
  description,
  href,
  image,
  alt = "",
  featured,
}: Project) {
  const className = cn("flex min-w-0 flex-col bg-background", featured && "sm:col-span-2");
  const content = (
    <>
      <div
        className={cn("aspect-8/5 overflow-hidden border-b bg-muted", featured && "sm:aspect-2/1")}
      >
        <ProjectImage src={image} alt={alt} />
      </div>
      <div className="flex flex-col gap-2 px-6 pt-5 pb-7">
        {meta && <p className="font-mono text-label text-muted-foreground">{meta}</p>}
        <h2 className="font-sans text-h3">{title}</h2>
        {description && (
          <p className="max-w-(--measure) text-body text-muted-foreground">{description}</p>
        )}
      </div>
    </>
  );

  if (!href) return <div className={className}>{content}</div>;
  return (
    <Link
      href={href}
      className={cn(
        className,
        "transition-colors hover:bg-muted focus-visible:-outline-offset-2 motion-reduce:transition-none",
      )}
    >
      {content}
    </Link>
  );
}
