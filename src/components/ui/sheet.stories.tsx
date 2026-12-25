import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, screen, waitFor } from "storybook/test";
import { Button } from "./button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "./sheet";

const meta = {
  title: "UI/Sheet",
  component: Sheet,
  // Its props are Radix's wiring: none changes how the sheet looks.
  parameters: { controls: { disable: true } },
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger asChild>
        <Button>Open sheet</Button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined} className="items-start gap-4 px-5 py-8">
        <SheetTitle>Sheet title</SheetTitle>
        <SheetClose asChild>
          <Button variant="secondary">Close</Button>
        </SheetClose>
      </SheetContent>
    </Sheet>
  ),
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = { args: { defaultOpen: true } };

export const EscapeReturnsFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open sheet" });
    await userEvent.click(trigger);
    // The sheet is portaled to <body>, outside the story's canvas.
    // It fades in from fully transparent.
    await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
};
