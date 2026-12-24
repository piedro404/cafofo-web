import type { Direction } from './direction';
import type { PlayerState } from './player-state';
import type { WorldInfo } from './world';

export type ServerMessage =
  | { type: 'welcome'; selfId: string; players: PlayerState[]; world: WorldInfo }
  | { type: 'join'; player: PlayerState }
  | { type: 'move'; id: string; x: number; y: number; facing: Direction }
  | { type: 'turn'; id: string; facing: Direction }
  | { type: 'leave'; id: string }
  | { type: 'error'; message: string };
