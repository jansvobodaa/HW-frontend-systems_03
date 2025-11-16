import React from "react";

export default function DeleteModal({ open, onClose, onConfirm }) {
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
        <h3>Opravdu chcete smazat tento seznam?</h3>
        <div style={{ margin: "16px 0" }}>Tato akce je nevratná.</div>
        <button onClick={onConfirm} style={{
          padding: "8px 16px", background: "#c00", color: "#fff",
          border: "none", borderRadius: 5, marginRight: 12, cursor: "pointer"
        }}>Smazat</button>
        <button onClick={onClose}
          style={{
            padding: "8px 16px", background: "#ddd", color: "#333",
            border: "none", borderRadius: 5, cursor: "pointer"
          }}>Zrušit</button>
      </div>
    </div>
  );
}
