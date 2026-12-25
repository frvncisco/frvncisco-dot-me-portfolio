import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { Icon } from "./icons";
import { OutLink } from "./out-link";
import { PageHeader } from "./page-header";
import { Button } from "./ui/button";

const meta = {
  component: PageHeader,
  args: { title: "Writings" },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Reading: Story = { args: { title: "About", reading: true, texture: true } };

export const WithSubtitle: Story = {
  args: {
    title: "Work",
    subtitle: "Product work, design systems and side projects.",
    texture: true,
  },
};

export const WithActions: Story = {
  args: {
    title: "Page not found",
    subtitle: "The page you’re looking for doesn’t exist or may have been moved.",
    texture: true,
    actions: (
      <Button asChild variant="primary" size="lg" arrow>
        <a href="https://example.com">Go to Home</a>
      </Button>
    ),
  },
};

const comingSoon = {
  title: "Coming soon",
  subtitle: "I’m still working out what goes here.",
  texture: true,
  art: "sheen",
  fill: true,
  actions: (
    <Button asChild size="lg">
      <OutLink href="https://example.com">
        <Icon name="github" />
        See my GitHub
      </OutLink>
    </Button>
  ),
} as const;

export const Fill: Story = {
  args: comingSoon,
  play: async ({ canvas }) => {
    const title = canvas.getByRole("heading", { level: 1, name: "Coming soon" });
    await expect(title).toBeVisible();
    // The art reaches above the header, where the site's nav is.
    const header = title.closest(".isolate")!;
    await expect(header.firstElementChild!.getBoundingClientRect().top).toBeLessThan(
      header.getBoundingClientRect().top,
    );
    await expect(canvas.getByRole("link", { name: /See my GitHub/ })).toHaveAttribute(
      "target",
      "_blank",
    );
  },
};

export const FillOnPhone: Story = {
  args: comingSoon,
  globals: { viewport: { value: "mobile1" } },
};

// The art carries on behind what follows from md.
export const Overlap: Story = {
  args: { ...WithSubtitle.args, overlap: true },
  render: (args) => (
    <>
      <PageHeader {...args} />
      <div className="over-art bg-background p-8">Page content</div>
    </>
  ),
};
