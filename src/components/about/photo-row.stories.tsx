import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { PhotoRow } from "./photo-row";

const meta = {
  component: PhotoRow,
  args: {
    photos: [
      { src: "/me.jpeg", alt: "Francisco smiling", caption: "[A short caption]" },
      { src: "/me.jpeg", alt: "Francisco smiling" },
      {},
    ],
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PhotoRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("listitem")).toHaveLength(3);
    await expect(canvas.getAllByRole("img", { name: "Francisco smiling" })).toHaveLength(2);
  },
};

export const NoPhotos: Story = {
  args: { photos: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("list")).toBeNull();
  },
};

export const OnPhone: Story = { globals: { viewport: { value: "mobile1" } } };
