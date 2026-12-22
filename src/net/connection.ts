import type { ClientMessage, ServerMessage } from '@/protocol';

type Handlers = {
    onOpen: () => void;
    onClose: () => void;
    onMessage: (message: ServerMessage) => void;
}

export class Connection {
    private socket: WebSocket | null = null;

    connect(handlers: Handlers): void { 
        if (this.socket) return;

        const protocol = location.protocol === 'https:' ? 'wss' : 'ws';
        const socket = new WebSocket(`${protocol}://${location.host}/ws`);

        socket.addEventListener('open', () => {
            handlers.onOpen();
        });

        socket.addEventListener('close', () => {
            this.socket = null;
            handlers.onClose();
        });

        socket.addEventListener('message', (event) => {
            const message: ServerMessage = JSON.parse(event.data);
            
            handlers.onMessage(message);
        });

        this.socket = socket;
    }

    send(message: ClientMessage): void {
        if (this.socket?.readyState === WebSocket.OPEN) {
            this.socket.send(JSON.stringify(message));
        }
    }

    disconnect(): void {
        this.socket?.close();
    }
}

export const connection = new Connection();