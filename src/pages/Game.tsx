import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useGameStore } from '../store/useGameStore';
import socketService from '../services/socket';
import GameCanvas from '../game/GameCanvas';
import ChatBox from '../components/ChatBox';
import './Game.css';

export default function Game() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const gameCanvasRef = useRef<GameCanvas | null>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Connect to socket
    socketService.connect();

    // Initialize game canvas
    if (canvasContainerRef.current && !gameCanvasRef.current) {
      gameCanvasRef.current = new GameCanvas(canvasContainerRef.current);

      // Join game with user data
      const player = {
        id: '',
        userId: user.id,
        username: user.username,
        position: { x: 400, y: 300 },
        avatar: user.avatar
      };

      socketService.joinGame(player);
    }

    return () => {
      if (gameCanvasRef.current) {
        gameCanvasRef.current.destroy();
        gameCanvasRef.current = null;
      }
      socketService.disconnect();
    };
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    socketService.disconnect();
    navigate('/login');
  };

  const handleCustomizeAvatar = () => {
    navigate('/avatar');
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Muffin</h1>
        <div className="user-info">
          <span>Welcome, {user?.username}!</span>
          <button onClick={handleCustomizeAvatar} className="customize-btn">
            Customize Avatar
          </button>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>

      <div className="game-content">
        <div ref={canvasContainerRef} className="canvas-container" />
        <ChatBox />
      </div>

      <div className="game-instructions">
        <p>Use arrow keys or WASD to move around • Click to chat</p>
      </div>
    </div>
  );
}
