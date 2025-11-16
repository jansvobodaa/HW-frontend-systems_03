import React, { useState, useEffect } from "react";

export default function EditNameModal({ open, initialName, onClose, onSubmit }) {
  const [name, setName] = useState(initialName || "");

  useEffect(() => {
    setName(initialName || "");
  }, [open, initialName]);

  if (!open) return null;

  return (
    <div style={{
      position: "fixed", left: 0, top: 0, width: "100vw", height: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.25)", zIndex: 99
    }}>
      <div style={{
        background: "#fff", borderRadius: 8, minWidth: 300, padding: 22,
        boxShadow: "0 2px 20px #0002"
      }}>
        <form
          onSubmit={e => {
            e.preventDefault();
            onSubmit(name);
          }}
        >
          <h3>Upravit název seznamu</h3>
          <input
            type="text"
            autoFocus
            required
            value={name}
            onChange={e => setName(e.target.value)}
            style={{
              width: "100%", fontSize: 16, padding: 8, margin: "12px 0",
              borderRadius: 5, border: "1px solid #ccc"
            }} />
          <button type="submit" style={{
            padding: "8px 18px", background: "#2877ff", color: "#fff",
            border: "none", borderRadius: 5, fontWeight: 500, cursor: "pointer"
          }}>Uložit</button>
          <button type="button" onClick={onClose} style={{
            padding: "8px 18px", background: "#eee", color: "#222", marginLeft: 8,
            border: "none", borderRadius: 5, fontWeight: 500, cursor: "pointer"
          }}>Zrušit</button>
        </form>
      </div>
    </div>
  );
}
