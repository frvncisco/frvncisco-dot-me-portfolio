// The rules of the small game on the Steam Deck: a ball jumps over towers. Distances are CSS pixels
// from the left edge and up from the ground.

export const BALL = { x: 36, size: 34 };
export const TOWER = 48;
const GAP = 190; // the least room between two towers
const GRAVITY = 1350;
const JUMP = 480;
const LEAN = 14; // how far the drawings are from the edges of their boxes

export type Game = {
  height: number;
  /** Upward speed. */
  speed: number;
  towers: { x: number; passed: boolean }[];
  score: number;
  isOver: boolean;
};

export const newGame = (width: number): Game => ({
  height: 0,
  speed: 0,
  towers: [60, 260, 480].map((past) => ({ x: width + past, passed: false })),
  score: 0,
  isOver: false,
});

/** Only from the ground. */
export function jump(game: Game) {
  if (game.height === 0) game.speed = JUMP;
}

/** Moves the game on by this many seconds. */
export function advance(game: Game, seconds: number, random = Math.random) {
  const pace = 140 + Math.min(110, game.score * 5);
  game.speed -= GRAVITY * seconds;
  game.height = Math.max(0, game.height + game.speed * seconds);
  if (game.height === 0) game.speed = Math.max(0, game.speed);

  for (const tower of game.towers) {
    tower.x -= pace * seconds;
    if (!tower.passed && tower.x + TOWER - 6 < BALL.x) {
      tower.passed = true;
      game.score++;
    }
    if (tower.x < -TOWER) {
      tower.x = Math.max(...game.towers.map(({ x }) => x)) + GAP + random() * 110;
      tower.passed = false;
    }
    const isAcross = tower.x + LEAN < BALL.x + BALL.size - 8 && tower.x + TOWER - LEAN > BALL.x + 8;
    if (isAcross && game.height < 28) game.isOver = true;
  }
}
