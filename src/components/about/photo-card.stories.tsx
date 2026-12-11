import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { PhotoCard } from "./photo-card";

const meta = {
  component: PhotoCard,
} satisfies Meta<typeof PhotoCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Placeholder: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector("figcaption")).toBeNull();
    await expect(canvasElement.querySelector("[data-picture-slot]")).toHaveAttribute("aria-hidden");
  },
};

export const WithCaption: Story = {
  args: { caption: "[Caption: a short line about the photo]" },
};

export const LongCaption: Story = {
  name: "Long caption",
  args: {
    caption:
      "A caption that runs past two lines wraps in full and makes the card taller, because a caption is never clipped or cut short with an ellipsis.",
  },
};

export const WithPhoto: Story = {
  args: { src: "/me.jpeg", alt: "Portrait of Francisco", caption: "Somewhere sunny." },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Portrait of Francisco" })).toBeVisible();
    // The caption sits inside the figure, so it belongs to it.
    await expect(canvas.getByRole("figure")).toContainElement(canvas.getByText("Somewhere sunny."));
  },
};

export const OnPhone: Story = {
  args: { caption: "[Caption: a short line about the photo]" },
  globals: { viewport: { value: "mobile2" } },
};
