import { create } from "storybook/theming";
import { themeColors } from "../src/lib/theme-colors.ts";

// Storybook's own screens, docs pages included, in the site's dark colors.
export default create({
  base: "dark",
  brandTitle: "Nightframe",
  colorPrimary: themeColors["dusk-lavender"],
  colorSecondary: themeColors["dusk-indigo"],
  appBg: themeColors["bg-deep"],
  appContentBg: themeColors.background,
  appPreviewBg: themeColors.background,
  appBorderColor: themeColors.border,
  barBg: themeColors["bg-deep"],
  barTextColor: themeColors["muted-foreground"],
  textColor: themeColors.foreground,
  textMutedColor: themeColors["muted-foreground"],
  inputBg: themeColors["surface-2"],
  inputBorder: themeColors["line-control"],
  inputTextColor: themeColors.foreground,
});
