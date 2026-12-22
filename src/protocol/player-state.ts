import type { Direction } from './direction';

export type PlayerState = {
  id: string;
  name: string;
  x: number;
  y: number;
  facing: Direction;
};
