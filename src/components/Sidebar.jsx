import React, { useState } from "react";
import { Nav } from "react-bootstrap";
import {
  FiPlus,
  FiSearch,
  FiBook,
  FiZap,
  FiGrid,
  FiFolder,
  FiUser,
  FiArrowUp,
  FiX,
} from "react-icons/fi";
import ChatHistoryMenu from "./ChatHistoryMenu";

export default function Sidebar({
  chats = [],
  onNewChat,
  onSelectChat,
  onClose,
  onChatAction,
}) {
  return (
    <div
      className="d-flex flex-column vh-100 p-3 sidebar-bg text-light border-end"
      style={{ width: 270 }}
    >
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="text-white mb-0">ChatGPT</h4>
        <button
          className="btn btn-sm btn-outline-light"
          onClick={onClose}
          style={{ border: "none" }}
        >
          <FiX size={18} />
        </button>
      </div>

      <Nav className="flex-column gap-3">
        <Nav.Link
          href="#"
          className="text-light d-flex align-items-center gap-2"
          onClick={onNewChat}
        >
          <FiPlus /> New chat
        </Nav.Link>
        <Nav.Link href="#" className="text-light d-flex align-items-center gap-2">
          <FiSearch /> Search chats
        </Nav.Link>
        <Nav.Link href="#" className="text-light d-flex align-items-center gap-2">
          <FiBook /> Library
        </Nav.Link>
        <Nav.Link
          href="https://sora.chatgpt.com/onboarding"
          target="_blank"
          rel="noopener noreferrer"
          className="text-light d-flex align-items-center gap-2"
        >
          <FiZap /> Sora
        </Nav.Link>
        <Nav.Link href="#" className="text-light d-flex align-items-center gap-2">
          <FiGrid /> GPTs
        </Nav.Link>
        <Nav.Link href="#" className="text-light d-flex align-items-center gap-2">
          <FiFolder /> Projects
        </Nav.Link>

        <div className="mt-3">
          <h6 className="text-white">Chats</h6>
          <div className="d-flex flex-column gap-2">
            {Array.isArray(chats) && chats.length > 0 ? (
              chats.map((chat) => (
                <div key={chat.id} className="d-flex align-items-center">
                  <button
                    className="btn btn-sm btn-outline-light text-start flex-grow-1"
                    style={{ marginRight: 6 }}
                    onClick={() => onSelectChat(chat.id)}
                  >
                    {chat.summary}
                  </button>
                  <ChatHistoryMenu
                    onAction={(action) => onChatAction(chat.id, action)}
                  />
                </div>
              ))
            ) : (
              <small className="text-secondary">No chats yet</small>
            )}
          </div>
        </div>
      </Nav>

      <div className="mt-auto border-top pt-3">
        <div className="d-flex align-items-center gap-2">
          <FiUser />
          <div>
            <div className="fw-bold">Prakash Pramanik</div>
            <small className="text-secondary">Free</small>
          </div>
        </div>
        <button className="btn btn-outline-light w-100 mt-2 d-flex align-items-center gap-2">
          <FiArrowUp /> Upgrade
        </button>
      </div>
    </div>
  );
}
