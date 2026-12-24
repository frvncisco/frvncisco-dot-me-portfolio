import { GrainArt } from "@/components/grain-art";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

// Home's only section: one screen tall, over moving art that runs edge to edge and behind the nav bar. A
// minimum height, so short screens scroll instead of clipping.
export function Hero() {
  return (
    <div className="relative isolate flex min-h-[max(480px,100svh)] flex-col justify-end page-inset py-8 md:py-12">
      <GrainArt
        picture="eclipse"
        center={[0.72, 0.36]}
        phoneCenter={[0.62, 0.3]}
        quiet="corner"
        moving
        underNav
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
      </div>
    </div>
  );
}
