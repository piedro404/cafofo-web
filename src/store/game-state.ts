import type { PlayerState, ServerMessage } from "@/protocol";

export type ConnectionStatus = 'idle' | 'connecting' | 'connected' | 'disconnected';

export type GameState = {
    status: ConnectionStatus;
    selfId: string | null;
    players: Record<string, PlayerState>;
    error: string | null;
}

export const initialGameState: GameState = {
    status: 'idle',
    selfId: null,
    players: {},
    error: null,
}

export function applyServerMessage(state: GameState, message: ServerMessage): GameState {
    switch (message.type) {
        case 'welcome':
            return {
                ...state,
                selfId: message.selfId,
                players: Object.fromEntries(
                    message.players.map((player) => [player.id, player]),
                ),
                status: 'connected',
                error: null,
            };
        case 'join':
            return {
                ...state,
                players: {
                    ...state.players,
                    [message.player.id]: message.player,
                },
            };
        case 'move': {
            const player = state.players[message.id];
            if (!player) return state;

            return {
                ...state,
                players: {
                    ...state.players,
                    [message.id]: {
                        ...player,
                        x: message.x,
                        y: message.y,
                        facing: message.facing,
                    },
                },
            };
        }
        case 'turn': {
            const player = state.players[message.id];
            if (!player) return state;

            return {
                ...state,
                players: {
                    ...state.players,
                    [message.id]: {
                        ...player,
                        facing: message.facing,
                    },
                },
            };
        }
        case 'leave':
            const { [message.id]: _, ...remainingPlayers } = state.players;
            return {
                ...state,
                players: remainingPlayers,
            };
        case 'error':
            return {
                ...state,
                error: message.message,
            };
        default:
            return state;
    }
}