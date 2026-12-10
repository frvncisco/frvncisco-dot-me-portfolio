import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { navCell } from "./cell";
import { ThemeToggle } from "./theme-toggle";

const meta = {
  component: ThemeToggle,
  args: { className: `${navCell} h-14 w-14` },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Toggles: Story = {
  // Starts dark in both theme runs, since it checks the switch to light.
  globals: { theme: "dark" },
  // A real view transition here crashes Chromium's test page when another story file runs at the
  // same time (reproduced with the Sheet's Escape story), so this takes the toggle's fallback path.
  beforeEach: ({ globals }) => {
    const proto = Document.prototype as { startViewTransition?: unknown };
    const original = proto.startViewTransition;
    const root = document.documentElement;
    const scheme = root.style.colorScheme;
    delete proto.startViewTransition;
    // Set here: in Storybook's window the theme toolbar applies its class only after play.
    root.classList.add("dark");
    return () => {
      // A browser without view transitions must not get an empty property back: the toggle checks
      // `"startViewTransition" in document`.
      if (original) proto.startViewTransition = original;
      // Put the page back to the toolbar's theme. The toggle sets color-scheme inline, which would
      // otherwise outlast this story in Storybook's window.
      root.classList.toggle("dark", globals.theme === "dark");
      root.style.colorScheme = scheme;
    };
  },
  play: async ({ canvas, userEvent }) => {
    const root = document.documentElement;
    await expect(root).toHaveClass("dark");
    await userEvent.click(canvas.getByRole("button", { name: "Switch to light theme" }));
    await waitFor(() => expect(root).not.toHaveClass("dark"));
    await expect(canvas.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
  },
};
