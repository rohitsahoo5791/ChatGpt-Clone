import React, { useEffect, useRef } from 'react';
import Message from './Message';
import Loader from './Loader';

export default function ChatWindow({ messages, loading, onRegenerate }) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  return (
    <div className="chat-window">
      {messages.length === 0 && !loading && (
        <div className="welcome-screen">
          <div className="welcome-content">
            <div className="chatgpt-logo">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h1>How can I help you today?</h1>
            
            <div className="example-prompts">
              <div className="prompt-category">
                <h3>Examples</h3>
                <div className="prompt-grid">
                  <button className="prompt-card">
                    "Explain quantum computing in simple terms"
                  </button>
                  <button className="prompt-card">
                    "Write a creative story about time travel"
                  </button>
                  <button className="prompt-card">
                    "Help me plan a healthy meal prep"
                  </button>
                  <button className="prompt-card">
                    "Debug this JavaScript code"
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="messages-container">
        {messages.map((message, index) => (
          <Message
            key={index}
            role={message.role}
            content={message.content}
            timestamp={message.timestamp}
            onRegenerate={index === messages.length - 1 ? onRegenerate : null}
            isLast={index === messages.length - 1}
          />
        ))}
        
        {loading && <Loader />}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
