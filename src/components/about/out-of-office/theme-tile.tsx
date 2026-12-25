import { Grain } from "@/components/grain";
import { ThemePicker } from "@/components/theme-picker";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { Tile } from "./tile";

export function ThemeTile() {
  return (
    <Tile wide>
      <Grain
        picture="current"
        core="tint"
        accent="tint-2"
        playOnHover
        className="absolute inset-0"
      />
      {/* The words share the dark box of the buttons, which keeps them readable over the art. */}
      <div className="absolute bottom-4 left-4 rounded-md bg-bg-deep">
        <h3 className="px-4 pt-3 font-heading text-tile-title">{OUT_OF_OFFICE.theme.title}</h3>
        <ThemePicker />
      </div>
    </Tile>
  );
}
