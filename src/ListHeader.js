import React, { useState } from "react";

export default function ListHeader({ listName, isOwner, editName, setEditName, onSave, ownerName }) {
  const [tempName, setTempName] = useState(listName);

  const save = () => {
    if (tempName.trim()) {
      onSave(tempName.trim());
      setEditName(false);
    }
  };

  return (
    <div style={{ marginBottom: 30, borderBottom: "1px solid #ddd", paddingBottom: 12 }}>
      {editName ? (
        <>
          <input
            type="text"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            style={{ fontSize: 24, padding: 8, width: "60%", borderRadius: 4, border: "1px solid #ccc" }}
          />
          <button onClick={save} style={{ marginLeft: 10, padding: "8px 16px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>Uložit</button>
          <button onClick={() => setEditName(false)} style={{ marginLeft: 8, padding: "8px 16px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>Zrušit</button>
        </>
      ) : (
        <>
          <h2 style={{ display: "inline-block" }}>{listName}</h2>
          {isOwner && (
            <button onClick={() => setEditName(true)} style={{ marginLeft: 20, padding: "6px 12px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
              Upravit název
            </button>
          )}
          <div style={{ marginTop: 6, color: "#555" }}>Vlastník: <strong>{ownerName}</strong></div>
        </>
      )}
    </div>
  );
}
