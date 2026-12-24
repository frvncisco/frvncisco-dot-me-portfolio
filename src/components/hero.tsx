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
        {/* Below 390px the text shrinks with the screen, so the second sentence stays on two lines. */}
        <BlurFade delay={0.04}>
          <h1 className="-ml-[0.03em] max-w-(--hero-measure-md) text-statement max-md:[font-size:min(8.2vw,var(--text-statement))] lg:max-w-(--hero-measure)">
            <span className="block text-balance">{DATA.hero.headline}</span>{" "}
            <span className="block text-balance text-muted-foreground">{DATA.hero.detail}</span>
          </h1>
        </BlurFade>
      </div>
    </div>
  );
}
