// The grain: a square tile of random values from -0.5 to 0.5 that repeats across the picture.

export const TILE = 512;
const WRAP = TILE - 1;

/** A seeded random number generator (mulberry32), so the grain is the same on every visit. */
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Takes out the slow variation (each value minus a blur of its neighbors), then ranks the values so
// they fill the range evenly again. Twice over, that makes blue noise.
function whiten(values: Float32Array) {
  const flat = new Float32Array(values.length);
  for (let y = 0; y < TILE; y++) {
    const row = y * TILE;
    const up = ((y - 1) & WRAP) * TILE;
    const down = ((y + 1) & WRAP) * TILE;
    for (let x = 0; x < TILE; x++) {
      const left = (x - 1) & WRAP;
      const right = (x + 1) & WRAP;
      const beside = values[row + left] + values[row + right] + values[up + x] + values[down + x];
      const corners =
        values[up + left] + values[up + right] + values[down + left] + values[down + right];
      flat[row + x] = values[row + x] * 0.75 - beside * 0.125 - corners * 0.0625;
    }
  }
  const counts = new Uint32Array(4097);
  const bin = (value: number) => ((value + 1) * 2048) | 0;
  for (const value of flat) counts[bin(value)]++;
  let below = 0;
  for (let i = 0; i < counts.length; i++) {
    const count = counts[i];
    counts[i] = below + (count >> 1);
    below += count;
  }
  return flat.map((value) => counts[bin(value)] / flat.length - 0.5);
}

/** Half plain random, which alone clumps, and half blue noise, which alone looks printed. */
function createFineTile() {
  const random = createRandom(3);
  const plain = Float32Array.from({ length: TILE * TILE }, () => random() - 0.5);
  const even = whiten(whiten(plain));
  return plain.map((value, i) => (value + even[i]) / 2);
}

// Larger specks: every pixel takes the value of its nearest speck, so they stay crisp and uneven.
function enlarge(fine: Float32Array, size: number) {
  const across = Math.round(TILE / size);
  const scale = across / TILE;
  const random = createRandom(17);
  const offsetX = new Float32Array(across * across);
  const offsetY = new Float32Array(across * across);
  for (let i = 0; i < offsetX.length; i++) {
    offsetX[i] = random();
    offsetY[i] = random();
  }
  const tile = new Float32Array(TILE * TILE);
  for (let y = 0, i = 0; y < TILE; y++) {
    const v = (y + 0.5) * scale;
    const cellY = Math.floor(v);
    for (let x = 0; x < TILE; x++, i++) {
      const u = (x + 0.5) * scale;
      const cellX = Math.floor(u);
      let nearest = Infinity;
      let speck = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const id = ((cellY + dy + across) % across) * across + ((cellX + dx + across) % across);
          const a = cellX + dx + offsetX[id] - u;
          const b = cellY + dy + offsetY[id] - v;
          const distance = a * a + b * b;
          if (distance < nearest) {
            nearest = distance;
            speck = id;
          }
        }
      }
      tile[i] = fine[Math.floor(speck / across) * TILE + (speck % across)];
    }
  }
  return tile;
}

const tiles = new Map<number, Float32Array>();

/** The tile for specks of this many canvas pixels. Made once, the first time it's needed. */
export function getTile(size: number): Float32Array {
  let tile = tiles.get(size);
  if (!tile) {
    tile = size <= 1 ? createFineTile() : enlarge(getTile(1), size);
    tiles.set(size, tile);
  }
  return tile;
}
