import type { Meta, StoryObj } from "@storybook/nextjs-vite";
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
