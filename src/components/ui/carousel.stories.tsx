import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, waitFor } from "storybook/test";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel";

// shadcn's carousel as shipped, with its own 32px buttons. The About page uses only its track and
// API, with ArrowButton instead (see about/photo-carousel).
const meta = {
  component: Carousel,
  render: (args) => (
    <div className="px-14">
      <Carousel {...args} aria-label="Slides" className="w-64">
        <CarouselContent>
          {[1, 2, 3].map((n) => (
            <CarouselItem key={n}>
              <div className="flex aspect-square items-center justify-center rounded-[10px] border bg-muted text-h3">
                {n}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await waitFor(() => expect(previous).toBeDisabled());
    await userEvent.click(canvas.getByRole("button", { name: "Next slide" }));
    await waitFor(() => expect(previous).toBeEnabled());
  },
};
