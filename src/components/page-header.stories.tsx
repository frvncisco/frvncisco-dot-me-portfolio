import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { Icon } from "./icons";
import { OutLink } from "./out-link";
import { PageHeader } from "./page-header";
import { Button } from "./ui/button";

const meta = {
  title: "Layout/PageHeader",
  component: PageHeader,
  args: { title: "Writings", texture: false, fill: false },
  // Buttons are elements, which a control can't edit.
  argTypes: { actions: { control: false } },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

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
    // It shows at once; only what is under it fades in.
    await expect(title.closest(".blur-fade")).toBeNull();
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
