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
    const email = canvas.getByRole("link", { name: "Email" });
    await expect(email.getAttribute("href")).toMatch(/^mailto:./);
    await expect(email).not.toHaveAttribute("target");
    for (const name of ["GitHub", "LinkedIn"]) {
      const link = canvas.getByRole("link", { name: `${name} (opens in a new tab)` });
      await expect(link.getAttribute("href")).toMatch(/^https:\/\/./);
      await expect(link).toHaveAttribute("target", "_blank");
    }
  },
};

export const Mobile: Story = { globals: { viewport: { value: "mobile1" } } };
