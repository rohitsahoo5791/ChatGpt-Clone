import React, { useState } from 'react';
import { Plus, MessageSquare, Trash2, Edit3, Search, Settings, HelpCircle, LogOut, ChevronDown } from 'lucide-react';

export default function Sidebar({ onNewChat, conversations = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  const filteredConversations = conversations.filter(conv =>
    conv.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <button className="new-chat-btn" onClick={onNewChat}>
          <Plus size={16} />
          New chat
        </button>
      </div>
      
      <div className="sidebar-content">
        {conversations.length > 0 && (
          <div className="search-section">
            <div className="search-container">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
        )}
        
        <div className="conversations-section">
          <div className="conversations-header">
            <h3>Recent</h3>
          </div>
          
          <div className="conversations-list">
            {filteredConversations.length > 0 ? (
              filteredConversations.map((conv, index) => (
                <div key={index} className="conversation-item">
                  <MessageSquare size={16} />
                  <span className="conversation-title">
                    {conv.title || `Chat ${index + 1}`}
                  </span>
                  <div className="conversation-actions">
                    <button className="action-btn" title="Rename">
                      <Edit3 size={12} />
                    </button>
                    <button className="action-btn" title="Delete">
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))
            ) : conversations.length > 0 ? (
              <div className="no-results">
                <p>No conversations found</p>
              </div>
            ) : (
              <div className="no-conversations">
                <div className="empty-state">
                  <MessageSquare size={24} />
                  <p>Your conversations will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="sidebar-footer">
        <div className="footer-actions">
          <button className="footer-btn" title="Help & FAQ">
            <HelpCircle size={16} />
            <span>Help & FAQ</span>
          </button>
          <button className="footer-btn" title="Settings">
            <Settings size={16} />
            <span>Settings</span>
          </button>
        </div>
        
        <div className="user-section">
          <div 
            className="user-info"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div className="user-avatar">
              <span>U</span>
            </div>
            <div className="user-details">
              <span className="user-name">User</span>
              <span className="user-plan">Free plan</span>
            </div>
            <ChevronDown size={16} className={`chevron ${showUserMenu ? 'open' : ''}`} />
          </div>
          
          {showUserMenu && (
            <div className="user-menu">
              <button className="menu-item">
                <Settings size={16} />
                Settings
              </button>
              <button className="menu-item">
                <HelpCircle size={16} />
                Help
              </button>
              <hr className="menu-divider" />
              <button className="menu-item logout">
                <LogOut size={16} />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
