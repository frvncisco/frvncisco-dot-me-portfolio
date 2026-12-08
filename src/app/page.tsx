import { Container } from "@/components/container";
import { HeroDither } from "@/components/hero-dither";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";

export default function Page() {
  return (
    // 57px / 73px: the nav plus its rule. A minimum, so short screens scroll instead of clipping.
    <Container
      as="main"
      className="flex min-h-[calc(100svh-57px)] flex-col justify-end pt-0 pb-10 md:min-h-[calc(100svh-73px)] md:pt-0 md:pb-10"
    >
      <HeroDither />
      {/* text-wrap: the base rule balances headings, but the design wraps this one normally. */}
      <h1 className="max-w-275 text-display text-wrap">{DATA.hero.headline}</h1>
      {/* No action on purpose: contact behavior isn't decided yet. */}
      <Button
        type="button"
        className="group mt-8 h-11 cursor-pointer gap-3 self-start rounded-lg px-5 text-button shadow-none active:bg-primary/80"
      >
        {DATA.hero.cta}
        <span
          aria-hidden="true"
          className="transition-transform motion-safe:group-hover:translate-x-1"
        >
          →
        </span>
      </Button>
    </Container>
  );
}
