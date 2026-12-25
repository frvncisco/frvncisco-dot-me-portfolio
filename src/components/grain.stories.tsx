import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import type { ArtColors } from "@/lib/grain/colors";
import { SHAPES, type ShapeName } from "@/lib/grain/shapes";
import { Grain, Shape } from "./grain";

const meta = {
  title: "UI/Grain",
  component: Grain,
  args: { picture: "current", core: "tint", accent: "tint-2", scale: 0.5, playOnHover: false },
  argTypes: { scale: { control: { type: "range", min: 0.25, max: 2, step: 0.25 } } },
  // `quiet` does nothing without words over the picture: GrainArt's stories show it.
  parameters: { controls: { exclude: ["asChild", "className", "quiet"] } },
} satisfies Meta<typeof Grain>;

export default meta;
type Story = StoryObj<typeof meta>;

// A Grain fills its box. The shapes size themselves, and a box would clip them.
const inBox: Story["decorators"] = [
  (Story) => (
    <div className="h-50 w-80">
      <Story />
    </div>
  ),
];

export const Default: Story = {
  decorators: inBox,
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector("canvas")).toBeInTheDocument());
  },
};

export const Discs: Story = {
  decorators: inBox,
  args: { picture: "discs", core: "dusk-amber", accent: undefined },
};

export const Glow: Story = { decorators: inBox, args: { picture: "glow", center: [0.5, 1] } };

type ShapesArgs = ArtColors & { size: number };

export const Shapes: StoryObj<ShapesArgs> = {
  args: { core: "tint", accent: "tint-2", size: 96 },
  argTypes: { size: { control: { type: "range", min: 32, max: 120, step: 8 } } },
  parameters: { controls: { include: ["core", "accent", "size"] } },
  render: ({ core, accent, size }) => (
    <ul className="grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
      {(Object.keys(SHAPES) as ShapeName[]).map((name) => (
        <li
          key={name}
          className="flex flex-col items-center gap-3 rounded-md border p-4 text-small"
        >
          <Shape name={name} core={core} accent={accent} size={size} />
          {name}
        </li>
      ))}
    </ul>
  ),
};
