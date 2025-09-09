import React, { useState, useRef, useEffect } from "react";
import { FiMoreVertical } from "react-icons/fi";

export default function ChatHistoryMenu({ onAction }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    if (!open) return;
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  return (
    <div className="position-relative" ref={ref}>
      <button
        className="btn btn-sm btn-outline-light"
        style={{ border: "none", padding: 3 }}
        onClick={() => setOpen((v) => !v)}
        tabIndex={-1}
      >
        <FiMoreVertical />
      </button>
      {open && (
        <div
          className="chat-history-menu"
          style={{
            position: "absolute",
            right: 0,
            top: 30,
            background: "#232529",
            color: "#eee",
            borderRadius: 6,
            boxShadow: "0 2px 14px #0006",
            zIndex: 5,
            minWidth: 130,
          }}
        >
          <button
            className="dropdown-item"
            onClick={() => { onAction("share"); setOpen(false); }}
          >
            Share
          </button>
          <button
            className="dropdown-item"
            onClick={() => { onAction("rename"); setOpen(false); }}
          >
            Rename
          </button>
          <button
            className="dropdown-item"
            onClick={() => { onAction("archive"); setOpen(false); }}
          >
            Archive
          </button>
          <button
            className="dropdown-item text-danger"
            onClick={() => { onAction("delete"); setOpen(false); }}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
