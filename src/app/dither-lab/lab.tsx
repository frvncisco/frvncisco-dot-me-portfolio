"use client";

import { COLORS, DOTS, RIPPLE, rippleShader, type Ripple } from "@/components/hero-dither";
import { HeroShade } from "@/components/hero-shade";
import { Dither, type DitherProps } from "@/components/magicui/dither";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { useEffect, useState } from "react";

type Dots = {
  dotSize: number;
  matrix: NonNullable<DitherProps["matrix"]>;
  intensity: number;
  speed: number;
  interactive: boolean;
};

type Key = Exclude<keyof Ripple, "points">;
type Slider = [key: Key, label: string, min: number, max: number, step: number];

const GROUPS: [title: string, sliders: Slider[]][] = [
  [
    "Rings",
    [
      ["spacing", "Spacing", 20, 300, 1],
      ["reach", "Reach", 80, 1600, 10],
      ["sharpness", "Thinness", 0.4, 6, 0.1],
      ["brightness", "Brightness", 0.2, 2.5, 0.05],
      ["haze", "Haze", 0, 0.4, 0.01],
    ],
  ],
  [
    "Shape",
    [
      ["roundness", "Diamond ↔ square", 1, 8, 0.25],
      ["stretch", "Stretch", 0.3, 3, 0.05],
      ["wobble", "Wobble", 0, 80, 1],
      ["arms", "Spiral arms", 0, 8, 1],
    ],
  ],
  [
    "Movement",
    [
      ["flow", "Flow (− is inward)", -5, 5, 0.1],
      ["offbeat", "Offbeat", -2, 2, 0.1],
      ["drift", "Drift distance", 0, 400, 5],
      ["driftPace", "Drift pace", 0, 6, 0.1],
      ["cursor", "Cursor strength", 0, 3, 0.1],
      ["cursorFlow", "Cursor flow", -5, 5, 0.1],
    ],
  ],
];

// The first Signal ripple. Presets build on it, so they don't shift when the hero does.
const BASE: Ripple = {
  spacing: 104.72,
  flow: 1.6,
  reach: 460,
  sharpness: 1.4,
  brightness: 0.9,
  haze: 0.05,
  sources: 2,
  points: [
    [0.82, 0.82],
    [0.18, 0.12],
    [0.2, 0.85],
    [0.8, 0.15],
  ],
  offbeat: 0.8,
  drift: 90,
  driftPace: 1,
  cursor: 1.3,
  cursorFlow: 2,
  roundness: 2,
  stretch: 1,
  wobble: 0,
  arms: 0,
};

const BASE_DOTS: Dots = { dotSize: 1, matrix: 8, intensity: 0.9, speed: 1, interactive: true };

const MATRICES = [2, 4, 8] as const;

const PRESETS: Record<string, Partial<Ripple>> = {
  Current: {},
  Original: {},
  "Slow swell": { spacing: 200, flow: 0.9, reach: 900, sharpness: 2.2, drift: 140 },
  "Fine lines": { spacing: 45, sharpness: 2.5, reach: 600 },
  Raindrops: { sources: 4, spacing: 42, reach: 170, sharpness: 1.8, flow: 3, brightness: 1.4 },
  "Hand-drawn": { wobble: 28, spacing: 120, sharpness: 2 },
  Spiral: { sources: 1, arms: 3, spacing: 130, reach: 900, drift: 40 },
  Diamonds: { roundness: 1, spacing: 90, reach: 1000, brightness: 1.2 },
};

export function Lab() {
  const [ripple, setRipple] = useState<Ripple>(RIPPLE);
  const [dots, setDots] = useState<Dots>(DOTS);
  const [shader, setShader] = useState(() => rippleShader(RIPPLE));
  const [keepMoving, setKeepMoving] = useState(false);
  const [resting, setResting] = useState(false);
  const [replays, setReplays] = useState(0);
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  // Each distinct shader compiles a GL program, so wait until a slider stops moving.
  useEffect(() => {
    const timer = setTimeout(() => setShader(rippleShader(ripple)), 150);
    return () => clearTimeout(timer);
  }, [ripple]);

  // Like the hero: move for 5s, then hold. Any change starts another 5s.
  useEffect(() => {
    const timer = setTimeout(() => setResting(true), 5000);
    return () => {
      clearTimeout(timer);
      setResting(false);
    };
  }, [ripple, dots, replays]);

  const settings = `export const RIPPLE: Ripple = ${JSON.stringify(ripple, null, 2)};

export const DOTS = ${JSON.stringify(dots, null, 2)} satisfies DitherProps;`;

  const change = (next: Partial<Ripple>) => {
    setRipple((current) => ({ ...current, ...next }));
    setCopied(false);
  };
  const changeDots = (next: Partial<Dots>) => {
    setDots((current) => ({ ...current, ...next }));
    setCopied(false);
  };
  const movePoint = (index: number, axis: 0 | 1, value: number) =>
    change({
      points: ripple.points.map((point, i): [number, number] =>
        i === index ? [axis === 0 ? value : point[0], axis === 1 ? value : point[1]] : point,
      ),
    });

  return (
    <main className="relative isolate flex min-h-[calc(100svh-var(--nav-offset))] flex-col justify-end px-5 pb-10 md:px-8">
      <Dither
        key={replays}
        {...dots}
        shader={shader}
        colors={COLORS}
        speed={keepMoving || !resting ? dots.speed : 0}
        className="-z-10"
      />

      <div className="absolute top-4 left-5 z-10 flex max-h-[max(18rem,calc(100svh-27rem))] w-72 flex-col gap-3 overflow-y-auto rounded-md border bg-background p-3 text-small md:left-8">
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="secondary" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? "Hide" : "Show"} controls
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setReplays(replays + 1)}>
            Replay
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => navigator.clipboard.writeText(settings).then(() => setCopied(true))}
          >
            <span aria-live="polite">{copied ? "Copied" : "Copy settings"}</span>
          </Button>
        </div>

        {open && (
          <>
            <Check label="Keep moving" checked={keepMoving} set={setKeepMoving} />

            <fieldset className="flex flex-wrap gap-2">
              <legend className="mb-2 font-medium">Presets</legend>
              {Object.entries(PRESETS).map(([name, preset]) => (
                <Button
                  key={name}
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    const hero = name === "Current";
                    change(hero ? RIPPLE : { ...BASE, ...preset });
                    changeDots(hero ? DOTS : BASE_DOTS);
                  }}
                >
                  {name}
                </Button>
              ))}
            </fieldset>

            {GROUPS.map(([title, sliders]) => (
              <Group key={title} title={title}>
                {sliders.map(([key, label, min, max, step]) => (
                  <Range
                    key={key}
                    label={label}
                    value={ripple[key]}
                    min={min}
                    max={max}
                    step={step}
                    set={(value) => change({ [key]: value })}
                  />
                ))}
              </Group>
            ))}

            <Group title="Sources">
              <Range
                label="How many"
                value={ripple.sources}
                min={1}
                max={4}
                step={1}
                set={(sources) => change({ sources })}
              />
              {ripple.points.slice(0, ripple.sources).map(([x, y], index) => (
                <div key={index} className="flex flex-col gap-2">
                  <Range
                    label={`Source ${index + 1}: left ↔ right`}
                    value={x}
                    min={-0.2}
                    max={1.2}
                    step={0.02}
                    set={(value) => movePoint(index, 0, value)}
                  />
                  <Range
                    label={`Source ${index + 1}: low ↔ high`}
                    value={y}
                    min={-0.2}
                    max={1.2}
                    step={0.02}
                    set={(value) => movePoint(index, 1, value)}
                  />
                </div>
              ))}
            </Group>

            <Group title="Dots">
              <Range
                label="Dot size"
                value={dots.dotSize}
                min={1}
                max={8}
                step={1}
                set={(dotSize) => changeDots({ dotSize })}
              />
              <label className="flex min-h-11 items-center justify-between gap-2">
                Dither pattern
                <select
                  className="rounded-md border bg-background p-1"
                  value={dots.matrix}
                  onChange={(event) =>
                    changeDots({
                      matrix: MATRICES.find((m) => m === Number(event.target.value)) ?? 8,
                    })
                  }
                >
                  <option value={2}>Coarse (2)</option>
                  <option value={4}>Medium (4)</option>
                  <option value={8}>Smooth (8)</option>
                </select>
              </label>
              <Range
                label="Intensity"
                value={dots.intensity}
                min={0.1}
                max={1.5}
                step={0.05}
                set={(intensity) => changeDots({ intensity })}
              />
              <Range
                label="Overall speed"
                value={dots.speed}
                min={0}
                max={4}
                step={0.1}
                set={(speed) => changeDots({ speed })}
              />
              <Check
                label="Reacts to cursor"
                checked={dots.interactive}
                set={(interactive) => changeDots({ interactive })}
              />
            </Group>

            <Group title="Settings as text">
              <textarea
                readOnly
                aria-label="Current settings"
                value={settings}
                rows={8}
                className="rounded-md border bg-background p-2 font-mono text-meta"
              />
            </Group>
          </>
        )}
      </div>

      <div className="relative">
        <HeroShade />
        <h1 className="max-w-275 text-display text-wrap">{DATA.hero.headline}</h1>
        <div aria-hidden="true" className="mt-8 h-11" />
      </div>
    </main>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="border-t pt-2">
      <summary className="min-h-8 cursor-pointer font-medium">{title}</summary>
      <div className="flex flex-col gap-2 pt-2">{children}</div>
    </details>
  );
}

function Range({
  label,
  value,
  set,
  ...range
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  set: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="flex justify-between gap-2">
        {label}
        <span className="font-mono text-meta text-muted-foreground">{+value.toFixed(2)}</span>
      </span>
      <input
        type="range"
        {...range}
        value={value}
        onChange={(event) => set(Number(event.target.value))}
      />
    </label>
  );
}

function Check({
  label,
  checked,
  set,
}: {
  label: string;
  checked: boolean;
  set: (checked: boolean) => void;
}) {
  return (
    <label className="flex min-h-8 cursor-pointer items-center gap-2">
      <input type="checkbox" checked={checked} onChange={(event) => set(event.target.checked)} />
      {label}
    </label>
  );
}
