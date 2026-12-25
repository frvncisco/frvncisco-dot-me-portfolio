import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { StampTitle } from "./stamp-title";

const meta = { component: StampTitle } satisfies Meta<typeof StampTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Title: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("heading", { level: 1 })).toHaveAccessibleName("About Francisco");
    const letter = canvas.getByText("F");
    await userEvent.hover(letter);
    await waitFor(() => expect(letter).not.toBeVisible());
    await userEvent.unhover(letter);
    await waitFor(() => expect(letter).toBeVisible(), { timeout: 3000 });
  },
};
