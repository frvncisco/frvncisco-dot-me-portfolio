import { Grain } from "@/components/grain";
import { ThemePicker } from "@/components/theme-picker";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { Tile } from "./tile";

export function ThemeTile() {
  return (
    // Its words are in the flow, so the row grows when large text wraps the colors.
    <Tile wide className="[container-type:inline-size] flex flex-col justify-end p-4">
      <Grain
        picture="current"
        core="tint"
        accent="tint-2"
        playOnHover
        quiet="spot"
        className="absolute inset-0 contrast-more:opacity-40 forced-colors:hidden"
      />
      <div className="relative">
        <h3 data-quiet className="mb-2 w-fit font-heading text-tile-title">
          {OUT_OF_OFFICE.theme.title}
        </h3>
        <ThemePicker />
      </div>
    </Tile>
  );
}
