import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { Hero } from "./hero";

const meta = {
  title: "Sections/Hero",
  component: Hero,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const heading = canvas.getByRole("heading", {
      level: 1,
      name: /Francisco\u00a0Santana.*engineer\. I take/,
    });
    await expect(heading).toBeVisible();
    // It shows at once, so that it counts as the page's largest paint.
    await expect(heading.closest(".blur-fade")).toBeNull();
  },
};

export const Phone: Story = { globals: { viewport: { value: "mobile1" } } };
