import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { Icon } from "@/components/icons";
import { Button } from "./button";

const meta = {
  title: "UI/Button",
  component: Button,
  args: { children: "View projects" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg", "icon"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const variants = ["primary", "secondary", "ghost"] as const;
const sizes = ["sm", "md", "lg"] as const;

export const Playground: Story = { args: { arrow: false, loading: false, disabled: false } };

export const VariantsAndSizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <div key={size} className="flex flex-wrap items-center gap-3">
          {variants.map((variant) => (
            <Button key={variant} size={size} variant={variant}>
              {variant} {size}
            </Button>
          ))}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const [size, height] of [
      ["sm", 32],
      ["md", 40],
      ["lg", 48],
    ] as const) {
      const button = canvas.getByRole("button", { name: `primary ${size}` });
      await expect(button.getBoundingClientRect().height).toBe(height);
    }
  },
};

export const LinkWithArrow: Story = {
  // A link has no disabled or loading state, and its label is inside the <a>.
  parameters: { controls: { include: ["variant", "size", "arrow"] } },
  args: {
    asChild: true,
    variant: "primary",
    size: "lg",
    arrow: true,
    children: <a href="mailto:hello@example.com">Email me</a>,
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Email me" });
    await expect(link.querySelector("svg")).not.toBeNull();
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};

export const Disabled: Story = { args: { disabled: true } };

export const Loading: Story = {
  args: { loading: true, children: "Sending" },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Sending" });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
  },
};

export const IconOnly: Story = {
  args: { size: "icon", "aria-label": "Close", children: <Icon name="close" /> },
  parameters: { controls: { include: ["variant", "disabled"] } },
};
