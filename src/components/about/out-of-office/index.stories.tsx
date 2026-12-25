import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import { OUT_OF_OFFICE } from "@/data/out-of-office";
import { OutOfOfficeGrid } from ".";

const meta = {
  title: "Sections/OutOfOffice",
  component: OutOfOfficeGrid,
  // Its one prop is the address of the song's preview, which stories leave out.
  parameters: { layout: "fullscreen", controls: { disable: true } },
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

export const Movies: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const film = () => canvasElement.querySelector("p.sr-only")?.textContent;
    await expect(film()).toBe("Amélie");
    const next = canvas.getByRole("button", { name: "Next film" });
    for (const name of ["Run Lola Run", "Spirited Away", "Moonrise Kingdom", "Amélie"]) {
      await userEvent.click(next);
      await expect(film()).toBe(name);
    }
  },
};

export const Trips: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Next trip" }));
    // The arrow is only for the eye: a screen reader gets words.
    await waitFor(() =>
      expect(canvas.getByRole("heading", { name: "Atlanta to [Place 2]" })).toBeVisible(),
    );
  },
};

export const Stamps: Story = {
  play: async ({ canvas, userEvent }) => {
    const sheet = canvas.getByRole("button", { name: "Leave a stamp" });
    const reset = canvas.getByRole("button", { name: "Reset" });
    const count = () => sheet.parentElement!.querySelectorAll("canvas").length;
    await waitFor(() => expect(count()).toBeGreaterThan(3));
    const atStart = count();
    await expect(reset).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(sheet);
    sheet.focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByText(`Stamps on the sheet: ${atStart + 2}`)).toBeInTheDocument();
    // A drag paints a trail, in the size that is chosen.
    const large = canvas.getByRole("button", { name: "Large" });
    await userEvent.click(large);
    await expect(large).toHaveAttribute("aria-pressed", "true");
    const { left, top } = sheet.getBoundingClientRect();
    const at = (x: number) => ({ clientX: left + x, clientY: top + 100 });
    await userEvent.pointer([
      { keys: "[MouseLeft>]", target: sheet, coords: at(10) },
      { target: sheet, coords: at(270) },
      { keys: "[/MouseLeft]", target: sheet, coords: at(270) },
    ]);
    await waitFor(() => expect(count()).toBeGreaterThan(atStart + 3));
    await userEvent.click(reset);
    await expect(canvas.getByText("Your stamps are gone")).toBeInTheDocument();
    await expect(reset).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Shuffle" }));
    await expect(canvas.getByText("New stamps on the sheet")).toBeInTheDocument();
    await expect(count()).toBeGreaterThan(3);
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

// Art is sized in pixels, so that enlarged text has the room it needs.
export const LargeText: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvas, canvasElement }) => {
    const root = document.documentElement;
    const record = canvas.getByRole("button", { name: "Spin the record" });
    const strip = canvasElement.querySelector<HTMLElement>(".film-strip")!;
    const portrait = canvas.getByRole("img", { name: OUT_OF_OFFICE.portrait.alt });
    // The frame of the plane window comes just before its button.
    const frame = canvas.getByRole("button", { name: "Next trip" })
      .previousElementSibling as HTMLElement;
    // The strip is as wide as its tile, so only its height counts.
    const sizes = () => [
      strip.offsetHeight,
      ...[record, portrait, frame].flatMap((art) => [art.offsetWidth, art.offsetHeight]),
    ];
    const before = sizes();
    root.style.fontSize = "200%";
    try {
      await expect(sizes()).toEqual(before);
      const photo = canvas.getByRole("button", { name: /^Photo 3 of 5/ });
      for (const art of [record, photo]) {
        const title = art.closest("[data-tile]")!.querySelector("h3")!;
        await expect(art.getBoundingClientRect().bottom).toBeLessThanOrEqual(
          title.getBoundingClientRect().top,
        );
      }
    } finally {
      root.style.fontSize = "";
    }
  },
};
