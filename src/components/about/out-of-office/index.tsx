import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { getSongPreview } from "@/lib/song-preview";
import { ClockTile } from "./clock-tile";
import { DeckTile } from "./deck-tile";
import { MoviesTile } from "./movies-tile";
import { PhotosTile } from "./photos-tile";
import { PortraitTile } from "./portrait-tile";
import { SongTile } from "./song-tile";
import { ThemeTile } from "./theme-tile";
import { TripsTile } from "./trips-tile";
import { StampsTile } from "./stamps-tile";

type OutOfOfficeProps = { previewUrl: string | null };

// Life outside work: Nightframe's TileGrid. The order fills every row at three, two and one column,
// so check all three when a tile comes, goes or changes size.
export function OutOfOfficeGrid({ previewUrl }: OutOfOfficeProps) {
  return (
    <section aria-labelledby="out-of-office" className="px-5 pb-10 md:px-8 md:pb-16">
      <h2 id="out-of-office" className="text-h2">
        {OUT_OF_OFFICE.title}
      </h2>
      <p className="mt-2 mb-6 text-body text-balance text-muted-foreground">
        {OUT_OF_OFFICE.subtitle}
      </p>
      <div className="grid grid-flow-dense auto-rows-[minmax(var(--tile-row),auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <PhotosTile />
        <PortraitTile />
        <MoviesTile />
        <ThemeTile />
        <SongTile previewUrl={previewUrl} />
        <TripsTile />
        <ClockTile />
        <DeckTile />
        <StampsTile />
      </div>
    </section>
  );
}

export async function OutOfOffice() {
  return <OutOfOfficeGrid previewUrl={await getSongPreview(OUT_OF_OFFICE.song.trackId)} />;
}
