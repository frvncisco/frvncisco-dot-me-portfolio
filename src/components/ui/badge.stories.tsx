import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./badge";

const meta = {
  title: "UI/Badge",
  component: Badge,
  args: { children: "Seedling" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Badge tone="accent">New</Badge>
      <Badge tone="success">Shipped</Badge>
      <Badge tone="warning">Needs review</Badge>
      <Badge tone="danger">Failed</Badge>
      <Badge tone="info">In progress</Badge>
    </div>
  ),
};
