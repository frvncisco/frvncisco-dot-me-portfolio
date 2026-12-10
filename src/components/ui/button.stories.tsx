import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Moon } from "lucide-react";
import { Button } from "./button";

const meta = {
  component: Button,
  args: { children: "Button" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const variants = ["default", "secondary", "outline", "ghost", "link", "destructive"] as const;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {variants.map((variant) => (
        <Button key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const VariantsLight: Story = { ...Variants, globals: { theme: "light" } };

export const Icon: Story = {
  args: { size: "icon", "aria-label": "Dark theme", children: <Moon aria-hidden size={16} /> },
};
