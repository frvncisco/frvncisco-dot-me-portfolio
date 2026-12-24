import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { OutOfOfficeGrid } from ".";

const meta = {
  component: OutOfOfficeGrid,
  parameters: { layout: "fullscreen" },
  args: { previewUrl: null },
} satisfies Meta<typeof OutOfOfficeGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grid: Story = {
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("heading", { level: 2, name: "Out of office" })).toBeVisible();
    await expect(canvasElement.querySelectorAll("[data-tile]")).toHaveLength(9);
  },
};

export const Photos: Story = {
  play: async ({ canvas, userEvent }) => {
    const last = canvas.getByRole("button", { name: /^Photo 5 of 5/ });
    await userEvent.click(last);
    await expect(last).toHaveAttribute("aria-pressed", "true");
    // The one in front leads to the next, round to the first.
    await userEvent.click(last);
    await expect(canvas.getByRole("button", { name: /^Photo 1 of 5/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
};

export const DominicanWords: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Next Dominican word" }));
    const word = canvas.getByText("¿Qué lo qué?");
    await expect(word).toBeVisible();
    await expect(word).toHaveAttribute("lang", "es");
  },
};

// Without a preview from Apple the record still turns.
export const Record: Story = {
  play: async ({ canvas, userEvent }) => {
    const record = canvas.getByRole("button", { name: "Spin the record" });
    await userEvent.click(record);
    await expect(record).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(record);
    await expect(record).toHaveAttribute("aria-pressed", "false");
  },
};

export const Game: Story = {
  play: async ({ canvas, userEvent }) => {
    const start = canvas.getByRole("button", { name: "Play a small game on the Steam Deck" });
    await userEvent.click(start);
    await waitFor(() => expect(canvas.getByRole("button", { name: "Jump" })).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(canvas.queryByRole("button", { name: "Close the game" })).not.toBeInTheDocument(),
    );
    await expect(start).toHaveFocus();
  },
};

export const OnPhone: Story = { globals: { viewport: { value: "mobile1" } } };
