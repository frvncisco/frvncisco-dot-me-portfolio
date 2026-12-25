import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { AboutIntro } from "./about-intro";

const meta = {
  title: "Sections/AboutIntro",
  component: AboutIntro,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AboutIntro>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: { viewport: { value: "desktop" } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { level: 1, name: "About Francisco" })).toBeVisible();
    // Email and Resume show their labels, the others only an icon.
    await expect(canvas.getByRole("link", { name: "Email" })).toBeVisible();
    for (const name of ["Resume", "LinkedIn", "GitHub"]) {
      await expect(
        canvas.getByRole("link", { name: `${name} (opens in a new tab)` }),
      ).toBeVisible();
    }
    // Experience is open first.
    await expect(canvas.getByText("Blackhawk Network")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Education" }));
    await expect(canvas.getByText("University of New Hampshire")).toBeVisible();
    await expect(canvas.getByText("Blackhawk Network")).not.toBeVisible();
  },
};

export const Tablet: Story = { globals: { viewport: { value: "tablet" } } };

export const OnPhone: Story = { globals: { viewport: { value: "mobile1" } } };
