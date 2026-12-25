import assert from "node:assert/strict";
import { test } from "node:test";
import { advance, BALL, jump, newGame } from "./jump-game.ts";

const STEP = 1 / 60;

test("without a jump the first tower ends the game", () => {
  const game = newGame(300);
  for (let i = 0; i < 600 && !game.isOver; i++) advance(game, STEP, () => 0.5);
  assert.ok(game.isOver);
  assert.equal(game.score, 0);
});

test("jumping in time scores, and goes on for a long while", () => {
  const game = newGame(300);
  for (let i = 0; i < 60 * 40 && !game.isOver; i++) {
    const pace = 140 + Math.min(110, game.score * 5);
    // Jump so that the top of the arc is over the tower.
    if (game.towers.some(({ x }) => x > BALL.x && x + 24 - (BALL.x + 17) < pace * 0.36)) jump(game);
    advance(game, STEP, () => 0.5);
  }
  assert.ok(!game.isOver, `over at ${game.score}`);
  assert.ok(game.score > 15);
});

test("there is no second jump in the air", () => {
  const game = newGame(300);
  jump(game);
  advance(game, 0.1);
  const { speed } = game;
  jump(game);
  assert.equal(game.speed, speed);
});
