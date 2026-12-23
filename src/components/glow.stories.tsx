import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Glow } from "./glow";

const meta = {
  component: Glow,
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="relative isolate h-60 overflow-hidden">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Glow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
