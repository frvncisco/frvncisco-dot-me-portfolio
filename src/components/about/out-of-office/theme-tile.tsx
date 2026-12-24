import { Grain } from "@/components/grain";
import { ThemePicker } from "@/components/theme-picker";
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
      <ThemePicker className="absolute bottom-4 left-4" />
    </Tile>
  );
}
