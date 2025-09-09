import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, Square } from 'lucide-react';

export default function InputBox({ onSend, loading, disabled }) {
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const textareaRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !loading && !disabled) {
      onSend(input);
      setInput('');
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollHeight, 200)}px`;
    }
  }, [input]);

  // Focus on textarea when component mounts
  useEffect(() => {
    if (textareaRef.current && !disabled) {
      textareaRef.current.focus();
    }
  }, [disabled]);

  const handleStop = () => {
    // This would be connected to stop generation in a real implementation
    console.log('Stop generation requested');
  };

  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    // Voice input functionality would be implemented here
  };

  return (
    <div className="input-container">
      <div className="input-wrapper">
        {loading && (
          <div className="generation-status">
            <div className="generation-indicator">
              <div className="typing-animation">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>ChatGPT is typing...</span>
            </div>
            <button 
              className="stop-btn"
              onClick={handleStop}
              title="Stop generating"
            >
              <Square size={14} />
              Stop generating
            </button>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="input-form">
          <div className={`input-area ${loading ? 'loading' : ''}`}>
            <button 
              type="button" 
              className="attach-btn" 
              disabled={loading}
              title="Attach files"
            >
              <Paperclip size={20} />
            </button>
            
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={loading ? "ChatGPT is responding..." : "Message ChatGPT..."}
              className="message-input"
              disabled={loading || disabled}
              rows={1}
              maxLength={4000}
            />
            
            <div className="input-controls">
              <button 
                type="button" 
                className={`voice-btn ${isListening ? 'listening' : ''}`}
                onClick={toggleVoiceInput}
                disabled={loading}
                title={isListening ? "Stop listening" : "Voice input"}
              >
                <Mic size={20} />
              </button>
              
              <button 
                type="submit" 
                className={`send-btn ${input.trim() && !loading ? 'active' : ''}`}
                disabled={!input.trim() || loading || disabled}
                title="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </form>
        
        <div className="input-footer">
          <div className="character-count">
            {input.length}/4000
          </div>
          <p>ChatGPT can make mistakes. Consider checking important information.</p>
        </div>
      </div>
    </div>
  );
}
