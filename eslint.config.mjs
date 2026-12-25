import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import storybook from "eslint-plugin-storybook";

// The repo's own rules. Each message is what a person or an agent sees instead of reading a doc.

// `no-restricted-syntax` doesn't merge between config blocks, so the list is shared and filtered.
const syntax = {
  dataUrl: {
    selector: "MemberExpression[object.name='DATA'][property.name='url']",
    message: "Build absolute links from `siteUrl` (@/lib/site-url), not DATA.url.",
  },
  blank: {
    selector: "JSXAttribute[name.name='target'][value.value='_blank']",
    message: "Links that leave the site use <OutLink> (@/components/out-link).",
  },
  external: {
    selector:
      "JSXOpeningElement[name.name=/^(a|Link)$/] > JSXAttribute[name.name='href'] Literal[value=/^(https?:)?\\u002F\\u002F/]",
    message: "Links that leave the site use <OutLink> (@/components/out-link).",
  },
  dynamicAnchor: {
    selector:
      "JSXOpeningElement[name.name='a'] > JSXAttribute[name.name='href'] > JSXExpressionContainer",
    message: "Use <OutLink> to leave the site, or <Link> to stay on it.",
  },
  hashAttribute: {
    selector: "JSXAttribute[name.name='href'][value.value='#']",
    message: "No link points at #: leave out what has no destination yet.",
  },
  hashProperty: {
    selector: "Property[key.name='href'][value.value='#']",
    message: "No link points at #: leave out what has no destination yet.",
  },
};
const restrict = (...names) => [
  "error",
  ...Object.entries(syntax)
    .filter(([name]) => !names.includes(name))
    .map(([, rule]) => rule),
];

const parentImports = {
  group: ["../*"],
  message: "Import through the @/ alias, not a parent path.",
};
// `patterns` replaces, not merges, so every block repeats the shared one.
const imports = (...patterns) => ["error", { patterns: [parentImports, ...patterns] }];
const noApp = { group: ["@/app/*"], message: "Components don't import from app/." };

const eslintConfig = defineConfig([
  ...nextVitals,
  // no-explicit-any, no-unused-vars and the rest of typescript-eslint's recommended rules.
  ...nextTypescript,
  // Story and .storybook/main.ts mistakes.
  ...storybook.configs["flat/recommended"],
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-syntax": restrict(),
      "no-restricted-imports": imports(),
    },
  },
  {
    files: ["src/components/**"],
    rules: { "no-restricted-imports": imports(noApp) },
  },
  {
    files: ["src/components/ui/**"],
    rules: {
      "no-restricted-imports": imports(noApp, {
        group: ["@/data/*"],
        message: "components/ui/ holds no site content.",
      }),
    },
  },
  {
    files: ["src/data/**"],
    rules: {
      "no-restricted-imports": "off",
      "@typescript-eslint/no-restricted-imports": imports({
        group: ["@/components/*", "@/lib/*", "@/app/*"],
        allowTypeImports: true,
        message: "data/ takes only types from components and lib.",
      }),
    },
  },
  {
    // Node's test runner can't resolve the @/ alias, so lib/ uses relative paths.
    files: ["src/lib/**"],
    rules: { "no-restricted-imports": "off" },
  },
  {
    files: ["src/lib/grain/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [{ group: ["react", "react/*", "react-dom"], message: "No React here." }] },
      ],
    },
  },
  // The two places that are meant to do what the rule forbids.
  { files: ["src/lib/site-url.ts"], rules: { "no-restricted-syntax": restrict("dataUrl") } },
  {
    files: ["src/components/out-link.tsx"],
    rules: { "no-restricted-syntax": restrict("blank", "dynamicAnchor") },
  },
  // Stories render sample links to check them.
  {
    files: ["src/**/*.stories.tsx"],
    rules: { "no-restricted-syntax": restrict("external", "dynamicAnchor") },
  },
  // Turns off stylistic rules that conflict with Prettier. Keep it last.
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".content-collections/**",
    "storybook-static/**",
    "coverage/**",
    // Claude Code checks out worktrees inside the repo; they are copies, not project source.
    ".claude/worktrees/**",
  ]),
]);

export default eslintConfig;
