import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { CarouselControls } from "./carousel-controls";

const meta = {
  component: CarouselControls,
  args: {
    canPrev: false,
    canNext: true,
    status: "Photo 1 of 3",
    onPrev: fn(),
    onNext: fn(),
  },
  decorators: [
    (Story) => (
      <div className="inline-flex">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CarouselControls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const First: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: "Previous photo" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Next photo" }));
    await expect(args.onNext).toHaveBeenCalledOnce();
  },
};

export const Middle: Story = {
  args: { canPrev: true, status: "Photo 2 of 3" },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText("Photo 2 of 3")).toHaveAttribute("aria-live", "polite");
    await userEvent.click(canvas.getByRole("button", { name: "Previous photo" }));
    await expect(args.onPrev).toHaveBeenCalledOnce();
  },
};

export const Last: Story = {
  args: { canPrev: true, canNext: false, status: "Photos 2 to 3 of 3" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Next photo" })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    await expect(canvas.getByRole("button", { name: "Previous photo" })).not.toHaveAttribute(
      "aria-disabled",
    );
  },
};

export const OnPhone: Story = {
  args: { canPrev: true, status: "Photo 2 of 3" },
  globals: { viewport: { value: "mobile2" } },
};
