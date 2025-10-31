# Muffin Frontend

React + TypeScript frontend for the Muffin virtual space application.

## Tech Stack

- React 18
- TypeScript
- Vite
- PixiJS (2D rendering engine)
- Socket.io Client
- Zustand (state management)
- React Router
- Axios

## Getting Started

### Install dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Environment Variables

Create a `.env` file:

```
VITE_API_URL=http://localhost:3001
```

For production, update to your backend URL.

## Features

- User authentication (login/register)
- Avatar customization with paper doll system
- Real-time multiplayer game canvas
- Live chat
- Responsive UI

## Project Structure

```
src/
├── components/     # Reusable components (ChatBox, etc.)
├── pages/          # Page components (Login, Register, Game, Avatar)
├── game/           # PixiJS game engine
├── services/       # API and Socket.io services
├── store/          # Zustand state stores
├── types/          # TypeScript type definitions
└── App.tsx         # Main app with routing
```
