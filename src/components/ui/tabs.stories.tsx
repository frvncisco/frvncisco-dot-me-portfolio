import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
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

// More than four rows: the fifth peeks out under the fade, and the rest is a scroll away.
export const ManyRows: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Example">
        <TabsTrigger value="One">One</TabsTrigger>
      </TabsList>
      <TabsPanels>
        <TabsContent value="One">
          {["1", "2", "3", "4", "5", "6", "7"].map((name) => (
            <p key={name} className="rounded-lg bg-muted p-4">
              Row {name}
            </p>
          ))}
        </TabsContent>
      </TabsPanels>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    const panel = canvas.getByRole("tabpanel");
    const fade = () => panel.style.getPropertyValue("--fade");
    const bottom = panel.getBoundingClientRect().bottom;
    await waitFor(() => expect(fade()).toBe("64px"));
    await waitFor(() =>
      expect(panel.getBoundingClientRect().bottom).toBeLessThan(
        canvas.getByText("Row 5").getBoundingClientRect().bottom,
      ),
    );
    await expect(canvas.getByText("Row 4").getBoundingClientRect().bottom).toBeLessThan(bottom);
    panel.scrollTop = panel.scrollHeight;
    await waitFor(() => expect(fade()).toBe("0px"));
  },
};

export const OnPhone: Story = { globals: { viewport: { value: "mobile1" } } };
