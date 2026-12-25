import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { applyTheme } from "@/lib/page-theme";
import { ThemePicker } from "./theme-picker";

const meta = {
  title: "UI/ThemePicker",
  component: ThemePicker,
  // It takes no props to try: the toolbar's paintbrush sets the theme.
  parameters: { controls: { disable: true } },
  decorators: [
    (Story) => (
      <div className="@container flex">
        <Story />
      </div>
    ),
  ],
  // The theme is on <html>, so it would stay on for the next story.
  beforeEach: () => () => {
    sessionStorage.clear();
    applyTheme("dark");
  },
} satisfies Meta<typeof ThemePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const rose = canvas.getByRole("button", { name: "Rose" });
    await userEvent.click(rose);
    await expect(rose).toHaveAttribute("aria-pressed", "true");
    await expect(document.documentElement).toHaveAttribute("data-theme", "rose");
  },
};

// The toolbar's theme switch, set by a story.
export const FromToolbar: Story = {
  globals: { theme: "amber" },
  play: async ({ canvas }) => {
    await expect(document.documentElement).toHaveAttribute("data-theme", "amber");
    await expect(canvas.getByRole("button", { name: "Amber" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
};

export const OnPhone: Story = { globals: { viewport: { value: "mobile1" } } };
