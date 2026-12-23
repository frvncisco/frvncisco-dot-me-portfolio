import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { CellGrid } from "./cell-grid";
import { ProjectCard } from "./project-card";

const meta = {
  component: ProjectCard,
  args: {
    title: "Atlanta events",
    meta: "Side project · 2026",
    description: "An interactive React sheet of the city's annual festivals.",
  },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <CellGrid columns={2}>
        <Story />
      </CellGrid>
    ),
  ],
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// No page yet, so nothing to click.
export const WithoutLink: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Atlanta events" })).toBeVisible();
    await expect(canvas.queryByRole("link")).toBeNull();
    await expect(canvas.queryByRole("img")).toBeNull();
  },
};

export const WithLinkAndImage: Story = {
  args: { href: "https://example.com", image: "/me.jpeg", alt: "Francisco at a desk" },
  play: async ({ canvas }) => {
    // The whole card is one link.
    await expect(canvas.getAllByRole("link")).toHaveLength(1);
    await expect(canvas.getByRole("img", { name: "Francisco at a desk" })).toBeVisible();
  },
};

// The featured card takes a full row next to two normal ones.
export const Grid: Story = {
  render: (args) => (
    <>
      <ProjectCard {...args} title="Featured project" featured />
      <ProjectCard {...args} title="Second project" />
      <ProjectCard {...args} title="Third project" />
    </>
  ),
};

export const GridOnTablet: Story = {
  ...Grid,
  globals: { viewport: { value: "tablet" } },
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector("[data-cells]")!;
    const [featured, second, third] = [...grid.children].map((el) => el.getBoundingClientRect());
    // Below this the cards stack, and the checks under it would mean nothing.
    await expect(grid.clientWidth).toBeGreaterThanOrEqual(640);
    await expect(featured.width).toBe(grid.clientWidth);
    await expect(third.top).toBe(second.top);
  },
};
