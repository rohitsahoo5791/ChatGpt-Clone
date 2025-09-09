import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem("cgpt_clone_chats");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1,
        summary: "Agenda",
        messages: ["What's on the agenda today?"],
        archived: false,
      },
    ];
  });

  const [activeChatId, setActiveChatId] = useState(chats[0]?.id || null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Save chats to localStorage
  useEffect(() => {
    localStorage.setItem("cgpt_clone_chats", JSON.stringify(chats));
  }, [chats]);

  const handleNewChat = () => {
    const newChat = {
      id: Date.now(),
      summary: "New Chat",
      messages: [],
      archived: false,
    };
    setChats((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  };

  const handleSelectChat = (id) => {
    setActiveChatId(id);
  };

  const handleUpdateMessages = (chatId, messages) => {
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages,
              summary:
                chat.messages.length === 0 && messages.length > 0
                  ? messages[0].split(" ").slice(0, 3).join(" ")
                  : chat.summary,
            }
          : chat
      )
    );
  };

  const handleChatAction = (id, action) => {
    if (action === "delete") {
      setChats((prev) => prev.filter((c) => c.id !== id));
      if (id === activeChatId) setActiveChatId(null);
    } else if (action === "archive") {
      setChats((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, archived: !c.archived } : c
        )
      );
    } else if (action === "rename") {
      const name = prompt("Enter new chat name:");
      if (name) {
        setChats((prev) =>
          prev.map((c) => (c.id === id ? { ...c, summary: name } : c))
        );
      }
    } else if (action === "share") {
      alert("Share chat feature not implemented; add logic as needed.");
    }
  };

  const activeChat = chats.find((c) => c.id === activeChatId);

  return (
    <div className="d-flex vh-100 main-bg">
      {isSidebarOpen && (
        <Sidebar
          chats={chats.filter((c) => !c.archived)}
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
          onClose={() => setIsSidebarOpen(false)}
          onChatAction={handleChatAction}
        />
      )}
      <div className="flex-grow-1 d-flex flex-column chat-bg text-light">
        {!isSidebarOpen && (
          <button
            className="btn btn-outline-light m-2"
            onClick={() => setIsSidebarOpen(true)}
          >
            Open Sidebar
          </button>
        )}
        <Dashboard
          activeChat={activeChat}
          onUpdateMessages={(msgs) =>
            handleUpdateMessages(activeChatId, msgs)
          }
        />
      </div>
    </div>
  );
}
