import React, { useState } from 'react';
import { useChat } from './hooks/useChat';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import InputBox from './components/InputBox';
import { Menu, X } from 'lucide-react';
import './App.css';

export default function App() {
  const { messages, sendMessage, loading, error, clearChat, regenerateResponse } = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNewChat = () => {
    clearChat();
    setSidebarOpen(false);
  };

  return (
    <div className="app">
      {/* Mobile sidebar toggle */}
      <button 
        className="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <div className={`sidebar-container ${sidebarOpen ? 'open' : ''}`}>
        <Sidebar onNewChat={handleNewChat} />
      </div>

      {/* Main chat area */}
      <div className="main-content">
        <div className="chat-container">
          <ChatWindow 
            messages={messages} 
            loading={loading} 
            onRegenerate={regenerateResponse}
          />
          
          {error && (
            <div className="error-message">
              <p>Error: {error}</p>
              <button onClick={() => window.location.reload()}>
                Retry
              </button>
            </div>
          )}
          
          <InputBox 
            onSend={sendMessage} 
            loading={loading} 
            disabled={!!error}
          />
        </div>
      </div>

      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}