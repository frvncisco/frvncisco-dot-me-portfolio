import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { aboutPhotos } from "@/lib/about-photos";
import { expect, waitFor } from "storybook/test";
import { PhotoCarousel } from "./photo-carousel";

const meta = {
  component: PhotoCarousel,
  args: { photos: aboutPhotos },
  decorators: [
    (Story) => (
      <div className="min-h-[560px] w-[560px] max-w-full border-l">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PhotoCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StepsThrough: Story = {
  name: "Steps through",
  play: async ({ canvas, userEvent }) => {
    const next = canvas.getByRole("button", { name: "Next photo" });
    // The live region is the only position text; there is no visible counter.
    // It stays empty until someone moves the photos, so nothing is read out on load.
    await waitFor(() => expect(next).not.toHaveAttribute("aria-disabled"));
    await expect(canvas.queryByText(/^Photos? \d/)).toBeNull();
    await userEvent.click(next);
    await waitFor(() => expect(canvas.getByText("Photo 2 of 3")).toBeInTheDocument());
    await userEvent.click(next);
    // The last stop: card 3 in place, its right edge at the cell's inset.
    await waitFor(() => expect(canvas.getByText("Photo 3 of 3")).toBeInTheDocument());
    await expect(next).toHaveAttribute("aria-disabled", "true");
    // Arrow keys move it while focus is inside.
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(canvas.getByText("Photo 2 of 3")).toBeInTheDocument());
  },
};

export const OnePhoto: Story = {
  name: "One photo",
  args: { photos: [aboutPhotos[0]] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button", { name: "Next photo" })).toBeNull();
  },
};

export const NoPhotos: Story = {
  name: "No photos",
  args: { photos: [] },
  play: async ({ canvas }) => {
    // Nothing to show means nothing rendered: no empty strip, no arrows, no "Photo 1 of 0".
    await expect(canvas.queryByRole("region", { name: "Photos of Francisco" })).toBeNull();
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};

export const OnPhone: Story = {
  globals: { viewport: { value: "mobile2" } },
  decorators: [
    (Story) => (
      <div className="w-full border-t">
        <Story />
      </div>
    ),
  ],
};
