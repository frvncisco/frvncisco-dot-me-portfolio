import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { SHAPES, type ShapeName } from "@/lib/grain/shapes";
import { Grain, Shape } from "./grain";

const meta = {
  component: Grain,
  args: { picture: "current", core: "tint", accent: "tint-2" },
  decorators: [
    (Story) => (
      <div className="h-50 w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Grain>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector("canvas")).toBeInTheDocument());
  },
};

export const Discs: Story = { args: { picture: "discs", core: "dusk-amber", accent: undefined } };

export const Glow: Story = { args: { picture: "glow", center: [0.5, 1] } };

export const Shapes: StoryObj = {
  render: () => (
    <ul className="grid grid-cols-4 gap-4">
      {(Object.keys(SHAPES) as ShapeName[]).map((name) => (
        <li key={name} className="text-small">
          <Shape name={name} core="tint" accent="tint-2" size={96} />
          {name}
        </li>
      ))}
    </ul>
  ),
};
