import type { Direction } from '@/protocol';

export const HOLD_DELAY_MS = 120;
export const HOLD_INTERVAL_MS = 150;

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
        this.held.push(direction);
        return [];
    }

    release(direction: Direction): void {
        this.held = this.held.filter((d) => d !== direction);

        if (this.held.length === 0) {
            this.nextStepAt = 0;
        }

        this.lastMoveAt = Number.NEGATIVE_INFINITY;
        this.facing = direction;
    }

    releaseAll(): void {
        this.held = [];
        this.nextStepAt = 0;
        this.lastMoveAt = Number.NEGATIVE_INFINITY;
    }

    tick(now: number): MovementAction[] {
        if (this.held.length === 0 || now < this.nextStepAt) {
            return [];
        }
        
        const actions: MovementAction[] = [];
        const direction = this.held[this.held.length - 1]!;

        if (now - this.lastMoveAt >= HOLD_DELAY_MS) {
            actions.push({ type: 'move', direction });
            this.lastMoveAt = now;
            this.nextStepAt = now + HOLD_INTERVAL_MS;
        } else {
            actions.push({ type: 'turn', direction });
        }

        return actions;
    }
}

