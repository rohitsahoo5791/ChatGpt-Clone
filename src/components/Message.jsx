import React, { useState } from 'react';
import { User, Bot, Copy, ThumbsUp, ThumbsDown, Check, RotateCcw } from 'lucide-react';

export default function Message({ role, content, timestamp, onRegenerate, isLast }) {
  const [copied, setCopied] = useState(false);
  const isUser = role === 'user';
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const formatContent = (text) => {
    // Enhanced text formatting with basic markdown-like support
    const lines = text.split('\n');
    const formattedLines = [];
    let inCodeBlock = false;
    let codeBlockContent = [];
    let codeBlockLang = '';

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      
      // Handle code blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End code block
          formattedLines.push(
            <div key={`code-${i}`} className="code-block">
              <div className="code-header">
                <span className="code-language">{codeBlockLang || 'code'}</span>
                <button 
                  className="code-copy-btn"
                  onClick={() => navigator.clipboard.writeText(codeBlockContent.join('\n'))}
                >
                  <Copy size={14} />
                </button>
              </div>
              <pre className="code-content">
                <code>{codeBlockContent.join('\n')}</code>
              </pre>
            </div>
          );
          inCodeBlock = false;
          codeBlockContent = [];
          codeBlockLang = '';
        } else {
          // Start code block
          inCodeBlock = true;
          codeBlockLang = line.slice(3).trim();
        }
        continue;
      }

      if (inCodeBlock) {
        codeBlockContent.push(line);
        continue;
      }

      // Handle inline code
      let formattedLine = line;
      formattedLine = formattedLine.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
      
      // Handle bold text
      formattedLine = formattedLine.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      
      // Handle italic text
      formattedLine = formattedLine.replace(/\*([^*]+)\*/g, '<em>$1</em>');

      // Handle bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        formattedLine = `<div class="bullet-point">• ${line.trim().slice(2)}</div>`;
      }

      // Handle numbered lists
      const numberedMatch = line.trim().match(/^(\d+)\.\s(.+)$/);
      if (numberedMatch) {
        formattedLine = `<div class="numbered-point">${numberedMatch[1]}. ${numberedMatch[2]}</div>`;
      }

      if (formattedLine.trim()) {
        formattedLines.push(
          <div 
            key={i} 
            className="message-line"
            dangerouslySetInnerHTML={{ __html: formattedLine }}
          />
        );
      } else {
        formattedLines.push(<br key={i} />);
      }
    }

    return formattedLines;
  };

  return (
    <div className={`message-container ${isUser ? 'user-message' : 'assistant-message'}`}>
      <div className="message-wrapper">
        <div className="avatar">
          {isUser ? (
            <div className="user-avatar">
              <User size={16} />
            </div>
          ) : (
            <div className="assistant-avatar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
          )}
        </div>
        
        <div className="message-content">
          <div className="message-header">
            <span className="message-role">
              {isUser ? 'You' : 'ChatGPT'}
            </span>
            {timestamp && (
              <span className="message-timestamp">
                {new Date(timestamp).toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            )}
          </div>
          
          <div className="message-text">
            {formatContent(content)}
          </div>
          
          {!isUser && (
            <div className="message-actions">
              <button 
                className={`action-btn ${copied ? 'copied' : ''}`}
                onClick={copyToClipboard}
                title="Copy message"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
              </button>
              <button 
                className="action-btn" 
                title="Good response"
              >
                <ThumbsUp size={14} />
              </button>
              <button 
                className="action-btn" 
                title="Bad response"
              >
                <ThumbsDown size={14} />
              </button>
              {isLast && onRegenerate && (
                <button 
                  className="action-btn regenerate-btn" 
                  onClick={onRegenerate}
                  title="Regenerate response"
                >
                  <RotateCcw size={14} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
