// Client -> Server. Validated at runtime: never trust the client.

import { z } from 'zod';
import { Direction } from './direction';

export const HelloMessage = z.object({
  type: z.literal('hello'),
  version: z.number().int(),
  name: z.string().trim().min(1).max(20),
});

export const MoveMessage = z.object({
  type: z.literal('move'),
  direction: Direction,
});

export const TurnMessage = z.object({
  type: z.literal('turn'),
  direction: Direction,
});

export const ClientMessage = z.discriminatedUnion('type', [HelloMessage, MoveMessage, TurnMessage]);

export type HelloMessage = z.infer<typeof HelloMessage>;
export type MoveMessage = z.infer<typeof MoveMessage>;
export type TurnMessage = z.infer<typeof TurnMessage>;
export type ClientMessage = z.infer<typeof ClientMessage>;
