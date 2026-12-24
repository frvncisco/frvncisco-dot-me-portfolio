import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { Hero } from "./hero";

const meta = {
  component: Hero,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Work with me" })).toHaveAttribute(
      "href",
      "/about#contact",
    );
  },
};

export const Phone: Story = { globals: { viewport: { value: "mobile1" } } };
