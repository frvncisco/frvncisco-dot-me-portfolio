import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";
import { CellGrid } from "./cell-grid";
import { Section } from "./section";
import { Button } from "./ui/button";

const meta = {
  component: Section,
  args: {
    title: "Experience",
    children: <p>I build the parts of an interface that other people build with.</p>,
  },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <CellGrid>
        <Story />
      </CellGrid>
    ),
  ],
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("region", { name: "Experience" })).toBeVisible();
  },
};

export const WithEyebrow: Story = { args: { eyebrow: "2021 to now" } };

const actions = (
  <>
    <Button asChild variant="primary" size="lg" arrow>
      <a href="mailto:hello@example.com">Email me</a>
    </Button>
    <Button asChild size="lg" arrow>
      <a href="https://example.com/resume.pdf">Résumé</a>
    </Button>
  </>
);

export const ProseWithActions: Story = {
  args: {
    title: "Bio",
    prose: true,
    actions,
    children: (
      <>
        <p>The first paragraph of a longer text, set larger than the default.</p>
        <p>The second, with more room above it.</p>
      </>
    ),
  },
};

export const ProseOnMobile: Story = {
  ...ProseWithActions,
  globals: { viewport: { value: "mobile1" } },
};
