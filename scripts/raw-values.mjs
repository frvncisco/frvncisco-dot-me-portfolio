// Finds colors, type sizes and radii typed by hand instead of taken from the tokens.
// Used by `pnpm tokens:check`.
const PALETTE =
  "black|white|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const COLORED =
  "bg|text|border(?:-[trblxyse])?|divide|outline|ring|ring-offset|inset-ring|shadow|inset-shadow|drop-shadow|accent|caret|decoration|placeholder|fill|stroke|from|via|to";

const COLOR = "a raw color: use a color token";
const RADIUS =
  "a radius Nightframe doesn't have: use rounded-sm, rounded-md, rounded-lg or rounded-full";
// shadcn's color names that have no token here, so Tailwind would silently draw nothing.
const MISSING = "accent|card|popover|secondary|input|destructive";
const RULES = [
  [
    new RegExp(`(?<![-\\w])(?:${COLORED})-(?:${MISSING})(?:-foreground)?(?![-\\w])`, "g"),
    "a shadcn color this site doesn't have: use a token",
  ],
  [/(?<![-\w])dark:(?=[-a-z[!*])/g, "a dark: variant: the site is dark only"],
  [/(?<![-\w])\.dark(?![-\w])(?=\s*[{,:)])/g, "a .dark class: the site is dark only"],
  [/#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?![-\w])/gi, COLOR],
  [/(?<![-\w])(?:rgb|hsl|hwb|lab|lch|oklab|oklch)a?\(/gi, COLOR],
  [new RegExp(`(?<![-\\w])(?:${COLORED})-(?:${PALETTE})(?:-\\d{2,3})?(?![-\\w])`, "g"), COLOR],
  [
    /(?<![-\w])text-(?:xs|sm|base|lg|xl|[2-9]xl)(?![-\w])/g,
    "a raw type size: use the type scale (text-body, text-small, ...)",
  ],
  [/(?<![-\w])text-\[[\d.]+(?:px|rem|em)\]/g, "a typed-in type size: use the type scale"],
  [/(?<![-\w])rounded(?:-[trblse]{1,2})?-(?:xs|xl|[2-9]xl)(?![-\w])/g, RADIUS],
  [/(?<![-\w])rounded(?:-[trblse]{1,2})?-\[[\d.]+(?:px|rem|em|%)\]/g, RADIUS],
];

// Comments are blanked, not removed, so line numbers hold. They may mention "PR #123", which would
// read as a hex color. The lookbehind keeps the // in URLs.
const withoutComments = (source) =>
  source
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "))
    .replace(/(?<!:)\/\/.*/g, "");

export function findRawValues(source) {
  return withoutComments(source)
    .split("\n")
    .flatMap((line, i) =>
      RULES.flatMap(([pattern, why]) =>
        [...line.matchAll(pattern)].map(([value]) => ({ line: i + 1, value, why })),
      ),
    );
}
