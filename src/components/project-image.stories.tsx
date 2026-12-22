import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { ProjectImage } from "./project-image";

const meta = {
  component: ProjectImage,
  args: { alt: "Francisco at a desk" },
} satisfies Meta<typeof ProjectImage>;

export default meta;
type Story = StoryObj<typeof meta>;

// /me.jpeg comes from Storybook's staticDirs (public/).
export const Loaded: Story = {
  args: { src: "/me.jpeg" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Francisco at a desk" })).toBeVisible();
  },
};

export const NoImage: Story = {
  args: { src: "" },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
  },
};

export const BrokenImage: Story = {
  args: { src: "/does-not-exist.jpeg" },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.queryByRole("img")).not.toBeInTheDocument());
  },
};
