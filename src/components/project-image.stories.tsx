import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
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

// A card whose image URL gets corrected after a failed load must try the new URL.
function CorrectedUrl() {
  const [src, setSrc] = useState("/does-not-exist.jpeg");
  return (
    <>
      <ProjectImage src={src} alt="Francisco at a desk" />
      <button type="button" onClick={() => setSrc("/me.jpeg")}>
        Use the working image
      </button>
    </>
  );
}

export const RecoversWhenSrcChanges: Story = {
  args: { src: "" }, // required by the type; CorrectedUrl sets its own
  render: () => <CorrectedUrl />,
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(canvas.queryByRole("img")).not.toBeInTheDocument());
    await userEvent.click(canvas.getByRole("button", { name: "Use the working image" }));
    await expect(await canvas.findByRole("img", { name: "Francisco at a desk" })).toBeVisible();
  },
};

export const BrokenImage: Story = {
  args: { src: "/does-not-exist.jpeg" },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.queryByRole("img")).not.toBeInTheDocument());
  },
};
