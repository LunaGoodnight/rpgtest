export interface Avatar {
  skinColor: string;
  hairStyle: string;
  hairColor: string;
  topClothing: string;
  bottomClothing: string;
  shoes: string;
  accessories: string[];
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: Avatar;
}

export interface Position {
  x: number;
  y: number;
}

export interface Player {
  id: string;
  userId: string;
  username: string;
  position: Position;
  avatar: Avatar;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface ChatMessage {
  userId: string;
  username: string;
  message: string;
  timestamp: Date;
}
