import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { Footer } from "./footer";

const meta = {
  component: Footer,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    for (const name of ["Email", "GitHub", "LinkedIn"]) {
      const link = canvas.getByRole("link", { name });
      await expect(link.getAttribute("href")).toMatch(/^(https:\/\/|mailto:)./);
    }
  },
};

export const Mobile: Story = { globals: { viewport: { value: "mobile1" } } };
