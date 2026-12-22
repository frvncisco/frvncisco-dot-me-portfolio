import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Globe } from "lucide-react";
import { expect } from "storybook/test";
import { ProjectCard } from "./project-card";

const meta = {
  component: ProjectCard,
  args: {
    title: "Chat Collect",
    href: "https://example.com",
    dates: "Jan 2024 - Feb 2024",
    description: "A tool to collect emails, built on the [GPT Store](https://example.com/store).",
    tags: ["Next.js", "Typescript", "PostgreSQL"],
    image: "/me.jpeg",
  },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole("heading", { name: "Chat Collect" })).toBeVisible();
    // One link per project: no hidden duplicate around the image.
    await expect(canvasElement.querySelector("a[aria-hidden]")).toBeNull();
    // The description is markdown: its link renders as a real link.
    await expect(canvas.getByRole("link", { name: "GPT Store" })).toHaveAttribute(
      "href",
      "https://example.com/store",
    );
    await expect(canvas.getByRole("link", { name: "Open Chat Collect" })).toHaveAttribute(
      "target",
      "_blank",
    );
  },
};

export const WithLinks: Story = {
  args: {
    links: [
      {
        icon: <Globe className="size-3" aria-hidden />,
        type: "Website",
        href: "https://example.com",
      },
      {
        icon: <Globe className="size-3" aria-hidden />,
        type: "Source",
        href: "https://example.com/src",
      },
    ],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Website" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Source" })).toBeVisible();
  },
};

export const NoImageOrLink: Story = {
  args: { href: undefined, image: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("img")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("link", { name: "Open Chat Collect" })).not.toBeInTheDocument();
  },
};
