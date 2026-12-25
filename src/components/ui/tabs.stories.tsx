import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fireEvent, waitFor } from "storybook/test";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "./tabs";

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  args: { defaultValue: "One" },
  argTypes: { defaultValue: { control: "inline-radio", options: ["One", "Two", "Three"] } },
  parameters: { controls: { include: ["defaultValue"] } },
  // The key remounts it, so that changing the control opens that tab.
  render: (args) => (
    <Tabs key={args.defaultValue} {...args}>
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

// More than four rows: the fifth peeks out under the fade, and the list drifts and loops.
export const ManyRows: Story = {
  // One tab, so there is no other to open.
  parameters: { controls: { disable: true } },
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
  play: async ({ canvas, userEvent }) => {
    const panel = canvas.getByRole("tabpanel");
    const bottom = (row: string) => canvas.getAllByText(row)[0].getBoundingClientRect().bottom;
    await waitFor(() =>
      expect(panel.getBoundingClientRect().bottom).toBeLessThan(bottom("Row 5") + panel.scrollTop),
    );
    await expect(panel.getBoundingClientRect().bottom).toBeGreaterThan(bottom("Row 4"));
    // The copy that closes the loop is only for the eyes.
    await expect(canvas.getAllByRole("listitem")).toHaveLength(7);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    await waitFor(() => expect(panel.scrollTop).toBeGreaterThan(2));
    // Keyboard focus stops it.
    await userEvent.tab();
    await userEvent.tab();
    await expect(panel).toHaveFocus();
    const stopped = panel.scrollTop;
    await new Promise((resolve) => setTimeout(resolve, 300));
    await expect(Math.abs(panel.scrollTop - stopped)).toBeLessThan(1);
  },
};

// The tests run with reduced motion, which holds the list still, so this story turns that off.
export const StopsOnTouch: Story = {
  render: ManyRows.render,
  parameters: ManyRows.parameters,
  beforeEach: () => {
    const real = window.matchMedia;
    window.matchMedia = () => real.call(window, "not all");
    return () => {
      window.matchMedia = real;
    };
  },
  play: async ({ canvas }) => {
    const panel = canvas.getByRole("tabpanel");
    await waitFor(() => expect(panel.scrollTop).toBeGreaterThan(2));
    await fireEvent.pointerDown(panel, { pointerType: "touch" });
    await fireEvent.pointerUp(panel, { pointerType: "touch" });
    const stopped = panel.scrollTop;
    // Longer than the wait after a scroll, so that a list that only pauses fails.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    await expect(Math.abs(panel.scrollTop - stopped)).toBeLessThan(1);
  },
};

export const OnPhone: Story = { globals: { viewport: { value: "mobile1" } } };
