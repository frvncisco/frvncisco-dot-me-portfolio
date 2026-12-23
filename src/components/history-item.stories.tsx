import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { HistoryItem } from "./history-item";

const meta = {
  component: HistoryItem,
  args: {
    icon: "work",
    title: "[Job title]",
    org: "[Company]",
    dates: "2023 – Now",
    description: "[One line on what you built.]",
  },
  decorators: [
    (Story) => (
      <div className="max-w-(--measure)">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HistoryItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Work: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 3, name: "[Job title] at [Company]" }),
    ).toBeVisible();
  },
};

export const Education: Story = {
  args: {
    icon: "education",
    title: "[Degree or program]",
    org: "[School]",
    dates: undefined,
    description: undefined,
  },
};

// /me.jpeg comes from Storybook's staticDirs (public/).
export const WithLogo: Story = { args: { logo: "/me.jpeg" } };

export const Mobile: Story = { globals: { viewport: { value: "mobile1" } } };
