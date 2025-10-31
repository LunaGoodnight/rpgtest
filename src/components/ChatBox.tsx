import { useState, useEffect, useRef } from 'react';
import socketService from '../services/socket';
import { useGameStore } from '../store/useGameStore';
import './ChatBox.css';

export default function ChatBox() {
  const [message, setMessage] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const chatMessages = useGameStore((state) => state.chatMessages);
  const addChatMessage = useGameStore((state) => state.addChatMessage);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Listen for chat messages
    socketService.onChatMessage((msg) => {
      addChatMessage(msg);
    });
  }, [addChatMessage]);

  useEffect(() => {
    // Auto-scroll to bottom when new message arrives
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      socketService.sendMessage(message);
      setMessage('');
    }
  };

  return (
    <div className={`chat-box ${isOpen ? 'open' : 'closed'}`}>
      <div className="chat-header">
        <h3>Chat</h3>
        <button onClick={() => setIsOpen(!isOpen)} className="toggle-btn">
          {isOpen ? '▼' : '▲'}
        </button>
      </div>

      {isOpen && (
        <>
          <div className="chat-messages">
            {chatMessages.map((msg, index) => (
              <div key={index} className="chat-message">
                <span className="username">{msg.username}:</span>
                <span className="message-text">{msg.message}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="chat-input-form">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              maxLength={200}
            />
            <button type="submit">Send</button>
          </form>
        </>
      )}
    </div>
  );
}
