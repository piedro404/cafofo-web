import { describe, expect, it } from 'vitest';
import { HOLD_DELAY_MS, MovementController, STEP_INTERVAL_MS } from './movement-controller.js';

describe('MovementController', () => {
  it('a tap in a new direction only turns', () => {
    const c = new MovementController('down');
    expect(c.press('right', 0)).toEqual([{ type: 'turn', direction: 'right' }]);
    c.release('right');
    expect(c.tick(500)).toEqual([]);
  });

  it('holding a new direction turns, then walks', () => {
    const c = new MovementController('down');
    c.press('right', 0);
    expect(c.tick(HOLD_DELAY_MS - 1)).toEqual([]);
    expect(c.tick(HOLD_DELAY_MS)).toEqual([{ type: 'move', direction: 'right' }]);
    expect(c.tick(HOLD_DELAY_MS + STEP_INTERVAL_MS)).toEqual([{ type: 'move', direction: 'right' }]);
  });

  it('pressing the facing direction walks at once', () => {
    const c = new MovementController('down');
    expect(c.press('down', 0)).toEqual([{ type: 'move', direction: 'down' }]);
  });

  it('changing direction while walking walks at once', () => {
    const c = new MovementController('right');
    c.press('right', 0);
    expect(c.press('down', 50)).toEqual([{ type: 'move', direction: 'down' }]);
  });

  it('switching keys with a tiny gap keeps walking', () => {
    const c = new MovementController('right');
    c.press('right', 0);
    c.release('right');
    expect(c.press('down', 100)).toEqual([{ type: 'move', direction: 'down' }]);
  });

  it('releasing the newest key falls back to the one still held', () => {
    const c = new MovementController('right');
    c.press('right', 0);
    c.press('down', 50);
    c.release('down');
    expect(c.tick(50 + STEP_INTERVAL_MS)).toEqual([{ type: 'move', direction: 'right' }]);
  });

  it('ignores keyboard auto-repeat', () => {
    const c = new MovementController('down');
    c.press('down', 0);
    expect(c.press('down', 30)).toEqual([]);
  });
});