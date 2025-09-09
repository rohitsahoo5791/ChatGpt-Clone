import React from 'react';

export default function Loader() {
  return (
    <div className="message-container assistant-message">
      <div className="message-wrapper">
        <div className="avatar">
          <div className="assistant-avatar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
        </div>
        
        <div className="message-content">
          <div className="message-header">
            <span className="message-role">ChatGPT</span>
          </div>
          
          <div className="typing-indicator">
            <div className="typing-animation">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
