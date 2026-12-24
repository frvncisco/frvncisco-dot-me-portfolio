"use client";

import { useEffect, useState } from "react";
import { GrainArt } from "@/components/grain-art";
import { pickNext, type Center, type PictureName } from "@/lib/grain/art";

type HeroPicture = { picture: PictureName; center: Center; phoneCenter?: Center };

const PICTURES: HeroPicture[] = [
  { picture: "eclipse", center: [0.72, 0.36], phoneCenter: [0.62, 0.3] },
  { picture: "current", center: [0.5, 0.5] },
  { picture: "bloom", center: [0.66, 0.42] },
  { picture: "shelves", center: [0.5, 0.5] },
  { picture: "steps", center: [0.5, 0.5] },
];

const KEY = "hero-art";

// Storage can be blocked. Then the same picture may come up twice in a row.
function readLast() {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

// Home's art: a different pattern on each load. The browser picks again when it takes over the page,
// which is safe because the markup is the same for every pattern.
export function HeroArt() {
  const [art] = useState(() => pickNext(PICTURES, readLast()));

  useEffect(() => {
    try {
      sessionStorage.setItem(KEY, art.picture);
    } catch {}
  }, [art]);

  return <GrainArt {...art} quiet="corner" moving underNav />;
}
