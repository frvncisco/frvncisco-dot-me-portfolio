import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { Hero } from "./hero";

const meta = {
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
    // It fades in from invisible, unless the viewer asks for reduced motion (as the test run does).
    await waitFor(() => expect(heading).toBeVisible());
  },
};

export const Phone: Story = { globals: { viewport: { value: "mobile1" } } };
