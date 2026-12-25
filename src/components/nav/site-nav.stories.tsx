import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, screen, waitFor } from "storybook/test";
import { SiteNav } from "./site-nav";

const meta = {
  title: "Layout/SiteNav",
  component: SiteNav,
  parameters: { layout: "fullscreen", nextjs: { navigation: { pathname: "/about" } } },
  // The page's <header>, which the mobile menu looks for when handing back focus. Padded as in
  // PageShell, so the row has the same room as on the site.
  decorators: [
    (Story) => (
      <header className="px-3 py-(--nav-gap) md:px-(--rail-inset-lg)">
        <Story />
      </header>
    ),
  ],
} satisfies Meta<typeof SiteNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  // The links show from md up, so a narrow Storybook canvas would hide them.
  globals: { viewport: { value: "desktop" } },
  play: async ({ canvas }) => {
    // Flagged pages are on in .storybook/main.ts.
    // The bar fades in from invisible, unless the viewer asks for reduced motion.
    await waitFor(() => expect(canvas.getByRole("link", { name: "Work" })).toBeVisible());
    await expect(canvas.getByRole("link", { name: "Francisco Santana, home" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Work with me" })).toHaveAttribute(
      "href",
      "/about",
    );
    await expect(canvas.getByRole("link", { name: "About" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};

// Left open, so the touch-target check in .storybook/preview.tsx measures the menu too.
export const MobileMenuOpen: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open menu" }));
    await expect(screen.getByRole("button", { name: "Close menu" })).toHaveFocus();
    // One button, not the page's and the menu's on top of each other.
    const buttons = screen
      .getAllByText("Work with me")
      .filter((el) => el.checkVisibility({ visibilityProperty: true }));
    await expect(buttons).toHaveLength(1);
  },
};

export const MobileMenu: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open menu" });
    await userEvent.click(trigger);
    await expect(screen.getByRole("button", { name: "Close menu" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
};

// The narrowest phone the site supports: 320px, where the button has no room to spare.
export const NarrowPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvas }) => {
    const label = document.createRange();
    label.selectNodeContents(canvas.getByRole("link", { name: "Work with me" }).firstChild!);
    // One box per line of text.
    await expect(label.getClientRects()).toHaveLength(1);
  },
};
