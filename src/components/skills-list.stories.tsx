import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SkillsList } from "./skills-list";

const meta = {
  component: SkillsList,
  args: {
    groups: [
      { icon: "code", label: "Frontend", items: ["React", "TypeScript", "Next.js"] },
      { icon: "grid", label: "Design systems", items: ["Storybook", "Design tokens"] },
      { icon: "terminal", label: "Tooling", items: ["Vitest", "Playwright", "Git"] },
      { icon: "pencil", label: "Design", items: ["Penpot"] },
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-(--measure)">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SkillsList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = { globals: { viewport: { value: "mobile1" } } };
