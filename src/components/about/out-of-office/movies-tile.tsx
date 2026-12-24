import Image from "next/image";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { Tile, TileCaption } from "./tile";

const { title, line, list, links } = OUT_OF_OFFICE.movies;

export function MoviesTile() {
  return (
    <Tile tall className="flex flex-col gap-4 p-4">
      <ul className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2">
        {list.map(({ name, src, focus }) => (
          <li key={name} className="flex min-w-0 flex-col gap-1">
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-md">
              <Image
                src={src}
                alt=""
                fill
                sizes="180px"
                style={{ objectPosition: focus }}
                className="object-cover"
              />
            </div>
            <p className="truncate text-small text-muted-foreground">{name}</p>
          </li>
        ))}
      </ul>
      <TileCaption title={title} line={line} links={links} className="static" />
    </Tile>
  );
}
