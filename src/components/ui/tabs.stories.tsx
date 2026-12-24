import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "./tabs";

const meta = {
  component: Tabs,
  args: { defaultValue: "One" },
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Example">
        {["One", "Two", "Three"].map((name) => (
          <TabsTrigger key={name} value={name}>
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsPanels>
        {["One", "Two", "Three"].map((name) => (
          <TabsContent key={name} value={name} className="min-h-(--control-touch)">
            <p>Panel {name}</p>
          </TabsContent>
        ))}
      </TabsPanels>
    </Tabs>
  ),
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Panel One")).toBeVisible();
    await expect(canvas.getByText("Panel Two")).not.toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Two" }));
    await expect(canvas.getByText("Panel Two")).toBeVisible();
    await expect(canvas.getByText("Panel One")).not.toBeVisible();
  },
};

export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("tab", { name: "One" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Two" })).toHaveFocus();
    await expect(canvas.getByText("Panel Two")).toBeVisible();
    await userEvent.keyboard("{End}");
    await expect(canvas.getByRole("tabpanel", { name: "Three" })).toBeVisible();
    // Around to the first.
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "One" })).toHaveFocus();
  },
};

export const OnPhone: Story = { globals: { viewport: { value: "mobile1" } } };
