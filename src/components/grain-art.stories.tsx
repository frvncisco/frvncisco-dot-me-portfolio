import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { GrainArt } from "./grain-art";

const meta = {
  title: "UI/GrainArt",
  component: GrainArt,
  args: { moving: false },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="relative isolate flex h-100 flex-col justify-end p-8">
        <Story />
        <p data-quiet className="w-fit text-body-lg">
          Words sit here, where the art is dim.
        </p>
      </div>
    ),
  ],
} satisfies Meta<typeof GrainArt>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Eclipse: Story = {
  args: { picture: "eclipse", center: [0.72, 0.36], quiet: "corner", moving: true },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector("canvas")?.width).toBeGreaterThan(300));
  },
};

export const Horizon: Story = {
  args: { picture: "horizon", center: [0.68, 0.46], quiet: "band" },
};

export const Sheen: Story = {
  args: { picture: "sheen", center: [0.5, 0.5], quiet: "corner" },
};

export const Current: Story = {
  args: { picture: "current", center: [0.5, 0.5], quiet: "corner", moving: true },
};

export const Bloom: Story = {
  args: { picture: "bloom", center: [0.66, 0.42], quiet: "corner", moving: true },
};

export const Shelves: Story = {
  args: { picture: "shelves", center: [0.5, 0.5], quiet: "corner", moving: true },
};

export const Steps: Story = {
  args: { picture: "steps", center: [0.5, 0.5], quiet: "corner", moving: true },
};
