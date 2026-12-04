import test from 'node:test';
import assert from 'node:assert/strict';
import {simulate} from '../../motion/merch.mjs';

test('dropped pieces settle on the floor, inside the walls, without overlapping', () => {
  const W = 600, H = 400;
  const bodies = Array.from({length: 8}, (_, i) => ({r: 40, x: 60 + i * 60, y: -i * 50, vx: (i % 2 ? 1 : -1) * 300, vy: 0, a: 0, va: 0, held: false}));
  for (let t = 0; t < 1200; t++) simulate(bodies, W, H, 1 / 120);
  for (const b of bodies) {
    assert.ok(b.x >= b.r - 0.5 && b.x <= W - b.r + 0.5, `x ${b.x}`);
    assert.ok(b.y <= H - b.r + 0.5, `y ${b.y}`);
    assert.ok(Math.abs(b.vy) < 120, `still moving ${b.vy}`);
  }
  for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
    const d = Math.hypot(bodies[i].x - bodies[j].x, bodies[i].y - bodies[j].y);
    assert.ok(d > 80 - 4, `overlap ${d}`);
  }
});

test('a held piece shoves the others and is not pushed back', () => {
  const held = {r: 40, x: 100, y: 360, vx: 600, vy: 0, a: 0, va: 0, held: true, tx: 160, ty: 360};
  const other = {r: 40, x: 220, y: 360, vx: 0, vy: 0, a: 0, va: 0, held: false};
  simulate([held, other], 600, 400, 1 / 120);
  assert.equal(held.x, 160);
  assert.ok(other.x >= 240 - 0.5 && other.vx > 0);
});
