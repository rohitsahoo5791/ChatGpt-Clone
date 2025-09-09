import React, { useState } from "react";

export default function Dashboard({ activeChat, onUpdateMessages }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...(activeChat?.messages || []), input];
    onUpdateMessages(newMessages);
    setInput("");
  };

  return (
    <div className="d-flex flex-column flex-grow-1 p-3">
      <div className="flex-grow-1 border rounded p-2 mb-3 overflow-auto" style={{ backgroundColor: "#232429", color: "white" }}>
        {activeChat ? (
          activeChat.messages.length > 0 ? (
            activeChat.messages.map((msg, i) => (
              <div key={i} className="mb-2">
                {msg}
              </div>
            ))
          ) : (
            <div>No messages yet</div>
          )
        ) : (
          <div>Select or start a chat</div>
        )}
      </div>
      <div className="d-flex">
        <input
          type="text"
          className="form-control me-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          style={{ backgroundColor: "#2a2a2a", color: "white", border: "1px solid #444" }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />
        <button className="btn btn-success" onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}
