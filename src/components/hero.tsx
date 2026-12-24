import Link from "next/link";
import { GrainArt } from "@/components/grain-art";
import { Icon } from "@/components/icons";
import BlurFade from "@/components/magicui/blur-fade";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";

const SOCIAL = [
  { name: "GitHub", icon: "github", href: DATA.contact.social.GitHub },
  { name: "LinkedIn", icon: "linkedin", href: DATA.contact.social.LinkedIn },
  { name: "Instagram", icon: "instagram", href: DATA.contact.social.Instagram },
] as const;

// Home's only section: one screen tall under the nav, over moving art that runs edge to edge. A
// minimum height, so short screens scroll instead of clipping.
export function Hero() {
  return (
    <div className="relative isolate flex min-h-[max(480px,calc(100svh-var(--nav-offset)))] flex-col justify-end page-inset py-8 md:py-12">
      <GrainArt
        picture="eclipse"
        center={[0.72, 0.36]}
        phoneCenter={[0.62, 0.3]}
        quiet="corner"
        moving
      />
      {/* The art dims behind this box, however tall it gets, so all text goes inside it. */}
      <div data-quiet className="flex flex-col items-start">
        {/* Below 360px the two largest styles shrink with the screen, or words would be cut off. */}
        <BlurFade delay={0.04}>
          <h1 className="-ml-[0.03em] max-w-(--hero-measure-md) text-statement text-pretty max-md:[font-size:min(10vw,var(--text-statement))] lg:max-w-(--hero-measure)">
            {DATA.hero.headline}
          </h1>
        </BlurFade>
        <BlurFade delay={0.08} className="mt-8 md:mt-10 lg:mt-12">
          <p className="text-intro text-pretty max-md:[font-size:min(5vw+0.125rem,var(--text-intro))]">
            {DATA.hero.subtitle}
          </p>
        </BlurFade>
        <BlurFade delay={0.12} className="mt-8 flex items-center gap-2 min-[360px]:gap-3 md:mt-10">
          <Button
            asChild
            variant="primary"
            size="lg"
            arrow
            className="whitespace-nowrap max-[359px]:px-3"
          >
            <Link href="/about#contact">{DATA.hero.cta}</Link>
          </Button>
          <nav aria-label="Social profiles" className="flex">
            {SOCIAL.map(({ name, icon, href }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                title={name}
                className="flex size-(--control-touch) items-center justify-center rounded-md transition-colors hover:bg-foreground/12 focus-visible:-outline-offset-2 motion-reduce:transition-none"
              >
                <Icon name={icon} />
              </a>
            ))}
          </nav>
        </BlurFade>
      </div>
    </div>
  );
}
