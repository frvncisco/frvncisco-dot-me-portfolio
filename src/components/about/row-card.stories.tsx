import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { RowCard } from "./row-card";

const meta = {
  component: RowCard,
  args: {
    shape: "arch",
    title: "[Job title]",
    detail: "[Company]",
    dates: "2023 – Now",
    description: "[One line on what you built.]",
  },
  decorators: [
    (Story) => (
      <div className="@container max-w-(--measure)">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RowCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Job: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "[Job title]" })).toBeVisible();
  },
};

export const Skills: Story = {
  args: {
    shape: "tower",
    title: "Design systems",
    detail: "Storybook, Design tokens",
    dates: undefined,
    description: undefined,
  },
};

export const WithLogo: Story = {
  args: { logo: "/logos/figma.svg", title: "Figma", detail: "Design" },
};

export const OnPhone: Story = { globals: { viewport: { value: "mobile1" } } };
