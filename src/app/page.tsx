import Link from "next/link";
import { HeroDither } from "@/components/hero-dither";
import { HeroShade } from "@/components/hero-shade";
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    // One screen tall under the nav. A minimum, so short screens scroll instead of clipping.
    <main className="relative isolate flex min-h-[max(480px,calc(100svh-var(--nav-offset)))] flex-col justify-end px-5 py-10 md:px-8">
      <HeroDither />
      <div className="relative">
        <HeroShade />
        {/* text-wrap: the base rule balances headings, but the design wraps this one normally. */}
        <BlurFade delay={BLUR_FADE_DELAY}>
          <h1 className="max-w-(--hero-measure) text-display text-wrap">{DATA.hero.headline}</h1>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 2} className="mt-8 flex">
          <Button asChild variant="primary" size="lg" arrow>
            <Link href="/about#contact">{DATA.hero.cta}</Link>
          </Button>
        </BlurFade>
      </div>
    </main>
  );
}
