import type { Direction } from '@/protocol';

export const HOLD_DELAY_MS = 120;
export const STEP_INTERVAL_MS = 150;
const WALK_GRACE_MS = 50;

export type MovementAction = {
  type: 'move' | 'turn';
  direction: Direction;
};

export class MovementController {
  private held: Direction[] = [];
  private nextStepAt = 0;
  private lastMoveAt = Number.NEGATIVE_INFINITY;

  constructor(private facing: Direction) {}

  press(direction: Direction, now: number): MovementAction[] {
    if (this.held.includes(direction)) return [];

    this.held.push(direction);

    const isWalking = now - this.lastMoveAt <= STEP_INTERVAL_MS + WALK_GRACE_MS;
    if (direction === this.facing || isWalking) return [this.move(direction, now)];

    this.facing = direction;
    this.nextStepAt = now + HOLD_DELAY_MS;
    return [{ type: 'turn', direction }];
  }

  release(direction: Direction): void {
    this.held = this.held.filter((d) => d !== direction);
  }

  releaseAll(): void {
    this.held = [];
    this.lastMoveAt = Number.NEGATIVE_INFINITY;
  }

  tick(now: number): MovementAction[] {
    const direction = this.held.at(-1);
    if (direction === undefined || now < this.nextStepAt) return [];

    return [this.move(direction, now)];
  }

  private move(direction: Direction, now: number): MovementAction {
    this.facing = direction;
    this.lastMoveAt = now;
    this.nextStepAt = now + STEP_INTERVAL_MS;
    return { type: 'move', direction };
  }
}
