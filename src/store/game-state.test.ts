import { describe, expect, it } from 'vitest';
import type { PlayerState, ServerMessage } from '@/protocol';
import { applyServerMessage, initialGameState, type GameState } from './game-state';

const ana: PlayerState = { id: 'a', name: 'Ana', x: 1, y: 2, facing: 'down' };
const bia: PlayerState = { id: 'b', name: 'Bia', x: 5, y: 6, facing: 'left' };

const connectedState = (): GameState => ({
  status: 'connected',
  selfId: 'a',
  players: { a: { ...ana }, b: { ...bia } },
  error: null,
});

describe('applyServerMessage', () => {
  it('welcome: sets selfId, replaces the players, connects and clears the error', () => {
    const state: GameState = {
      ...initialGameState,
      status: 'connecting',
      players: { old: { ...ana, id: 'old' } },
      error: 'previous error',
    };

    expect(
      applyServerMessage(state, { type: 'welcome', selfId: 'a', players: [ana, bia] }),
    ).toEqual(connectedState());
  });

  it('join: adds the player and keeps the others', () => {
    const caio: PlayerState = { id: 'c', name: 'Caio', x: 0, y: 0, facing: 'up' };

    expect(applyServerMessage(connectedState(), { type: 'join', player: caio })).toEqual({
      ...connectedState(),
      players: { a: ana, b: bia, c: caio },
    });
  });

  it('move: updates only the position and facing of the target player', () => {
    const message: ServerMessage = { type: 'move', id: 'b', x: 6, y: 7, facing: 'right' };

    expect(applyServerMessage(connectedState(), message)).toEqual({
      ...connectedState(),
      players: { a: ana, b: { ...bia, x: 6, y: 7, facing: 'right' } },
    });
  });

  it('turn: changes the facing without moving the player', () => {
    expect(applyServerMessage(connectedState(), { type: 'turn', id: 'b', facing: 'up' })).toEqual({
      ...connectedState(),
      players: { a: ana, b: { ...bia, facing: 'up' } },
    });
  });

  it('leave: removes only the player who left', () => {
    expect(applyServerMessage(connectedState(), { type: 'leave', id: 'b' })).toEqual({
      ...connectedState(),
      players: { a: ana },
    });
  });

  it('error: stores the message and keeps the rest of the state', () => {
    expect(
      applyServerMessage(connectedState(), { type: 'error', message: 'Room is full' }),
    ).toEqual({ ...connectedState(), error: 'Room is full' });
  });

  it('move and turn: ignore unknown players', () => {
    const state = connectedState();

    expect(applyServerMessage(state, { type: 'move', id: 'x', x: 1, y: 1, facing: 'up' })).toBe(
      state,
    );
    expect(applyServerMessage(state, { type: 'turn', id: 'x', facing: 'up' })).toBe(state);
  });

  it('does not mutate the original state', () => {
    const messages: ServerMessage[] = [
      { type: 'welcome', selfId: 'b', players: [bia] },
      { type: 'join', player: { ...ana, id: 'c' } },
      { type: 'move', id: 'a', x: 9, y: 9, facing: 'up' },
      { type: 'turn', id: 'a', facing: 'up' },
      { type: 'leave', id: 'a' },
      { type: 'error', message: 'oops' },
    ];

    for (const message of messages) {
      const state = connectedState();
      const next = applyServerMessage(state, message);

      expect(next).not.toBe(state);
      expect(state).toEqual(connectedState());
    }
  });
});
