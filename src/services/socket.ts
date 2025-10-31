import { io, Socket } from 'socket.io-client';
import { Player, Position, ChatMessage } from '../types';

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

class SocketService {
  private socket: Socket | null = null;

  connect() {
    if (!this.socket) {
      this.socket = io(SOCKET_URL);
      console.log('Socket connecting...');
    }
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  joinGame(player: Player) {
    if (this.socket) {
      this.socket.emit('player:join', player);
    }
  }

  movePlayer(position: Position) {
    if (this.socket) {
      this.socket.emit('player:move', { position });
    }
  }

  sendMessage(message: string) {
    if (this.socket) {
      this.socket.emit('chat:message', { message });
    }
  }

  onPlayersList(callback: (players: Player[]) => void) {
    if (this.socket) {
      this.socket.on('players:list', callback);
    }
  }

  onPlayerJoined(callback: (player: Player) => void) {
    if (this.socket) {
      this.socket.on('player:joined', callback);
    }
  }

  onPlayerMoved(callback: (data: { id: string; position: Position }) => void) {
    if (this.socket) {
      this.socket.on('player:moved', callback);
    }
  }

  onPlayerLeft(callback: (data: { id: string }) => void) {
    if (this.socket) {
      this.socket.on('player:left', callback);
    }
  }

  onChatMessage(callback: (message: ChatMessage) => void) {
    if (this.socket) {
      this.socket.on('chat:message', callback);
    }
  }
}

export default new SocketService();
