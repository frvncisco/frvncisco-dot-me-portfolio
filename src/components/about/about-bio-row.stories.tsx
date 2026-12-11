import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { AboutBioRow } from "./about-bio-row";

const meta = {
  component: AboutBioRow,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof AboutBioRow>;

export default meta;
type Story = StoryObj<typeof meta>;

// Storybook's desktop viewport is 1280px, where the row turns side by side.
export const Desktop: Story = {
  globals: { viewport: { value: "desktop" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Photos of Francisco" })).toBeVisible();
    await expect(canvas.getByText(/software engineer in Atlanta/)).toBeVisible();
  },
};

export const Stacked: Story = {
  globals: { viewport: { value: "tablet" } },
};

export const OnPhone: Story = {
  globals: { viewport: { value: "mobile2" } },
};
