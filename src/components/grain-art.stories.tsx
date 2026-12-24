import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { GrainArt } from "./grain-art";

const meta = {
  component: GrainArt,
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
