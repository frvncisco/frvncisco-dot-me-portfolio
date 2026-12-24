import Image from "next/image";
import type { Photo } from "@/lib/about-photos";

// Three photos in a row. On phones the first spans the width and the other two share the next row.
export function PhotoRow({ photos }: { photos: Photo[] }) {
  if (photos.length === 0) return null;
  return (
    <ul className="grid grid-cols-2 gap-2 px-5 pb-10 max-md:*:first:col-span-2 md:grid-cols-3 md:gap-4 md:px-8 md:pb-16">
      {photos.map((photo, index) => (
        <li key={index}>
          <figure>
            <div className="relative flex aspect-[20/21] items-center justify-center overflow-hidden rounded-lg bg-muted forced-colors:border">
              {photo.src ? (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1200px) 368px, (min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <span aria-hidden="true" className="font-mono text-label text-muted-foreground">
                  Photo
                </span>
              )}
            </div>
            {photo.caption && (
              <figcaption className="mt-3 text-small text-muted-foreground">
                {photo.caption}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  );
}
