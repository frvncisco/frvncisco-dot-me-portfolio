import type { Photo } from "@/lib/about-photos";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function PhotoCard({ src, alt, caption, className }: Photo & { className?: string }) {
  return (
    <figure className={cn("w-[min(400px,80vw)]", className)}>
      <div className="relative flex aspect-[20/21] items-center justify-center overflow-hidden border bg-muted">
        {src ? (
          <Image
            src={src}
            alt={alt ?? ""}
            fill
            sizes="(min-width: 1280px) 400px, 80vw"
            className="object-cover"
          />
        ) : (
          <span
            data-picture-slot
            aria-hidden
            className="font-mono text-label text-muted-foreground"
          >
            Photo
          </span>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-small text-muted-foreground">{caption}</figcaption>
      )}
    </figure>
  );
}
