/// <reference types="vite/client" />
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { RowCard } from "./row-card";

// Only the file names are read. The files are served from public/ (staticDirs).
const LOGOS = Object.keys(import.meta.glob("../../../public/logos/*")).map((path) =>
  path.replace("../../../public", ""),
);

const meta = {
  title: "UI/RowCard",
  component: RowCard,
  args: {
    shape: "wheel",
    title: "[Company]",
    role: "[Job title]",
    dates: "2023–Now",
    description: "[One line on what you built.]",
    isOpen: false,
  },
  argTypes: {
    logo: {
      control: "select",
      options: ["none", ...LOGOS],
      mapping: { none: undefined },
    },
  },
  decorators: [
    (Story) => (
      <div className="@container max-w-(--measure)">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RowCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Job: Story = {
  globals: { viewport: { value: "desktop" } },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: /^\[Company\]\s*\/\s*\[Job title\]$/ }),
    ).toBeVisible();
  },
};

export const Linked: Story = {
  args: {
    title: "[School]",
    href: "https://example.com/",
    role: undefined,
    description: "[Certificate]",
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "[School] (opens in a new tab)" });
    await expect(link).toHaveAttribute("href", "https://example.com/");
    await expect(link).toHaveAttribute("target", "_blank");
  },
};

export const Open: Story = {
  args: { shape: "flower", href: "mailto:name@example.com", dates: "Next", isOpen: true },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Email me about this open spot" });
    await expect(link).toHaveAttribute("href", "mailto:name@example.com");
  },
};

export const Skills: Story = {
  args: {
    shape: "tower",
    title: "Design systems",
    role: undefined,
    dates: undefined,
    description: "Storybook, Design tokens",
  },
};

export const WithLogo: Story = {
  args: {
    logo: "/logos/figma.svg",
    title: "Figma",
    role: undefined,
    dates: undefined,
    description: "Design",
  },
};

export const OnPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvas }) => {
    // The job title is on its own line, without the slash.
    await expect(
      canvas.getByRole("heading", { level: 2, name: "[Company] [Job title]" }),
    ).toBeVisible();
  },
};
