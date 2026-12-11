import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn } from "storybook/test";
import { ArrowButton } from "./arrow-button";

const meta = {
  component: ArrowButton,
  args: { direction: "next", onClick: fn() },
  // The cell has no outline of its own; CarouselControls draws it. Shown on the pair's fill.
  decorators: [
    (Story) => (
      <div className="inline-flex border bg-background">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ArrowButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Next: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Next photo" }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Previous: Story = { args: { direction: "previous" } };

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Next photo" });
    await expect(button).toHaveAttribute("aria-disabled", "true");
    // Still focusable, so keyboard focus stays put at the end of the list.
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Focused: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Next photo" })).toHaveFocus();
  },
};

// 44px square below md, for the mobile touch-target rule.
export const OnPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
};
