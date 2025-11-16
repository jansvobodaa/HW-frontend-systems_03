import React from "react";

export default function ItemsList({
  items,
  showResolved,
  setShowResolved,
  toggleResolved,
  removeItem,
  addItem,
  newItemName,
  setNewItemName
}) {
  return (
    <section style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8, backgroundColor: "#f9f9f9" }}>
      <h3>Položky seznamu</h3>
      <label style={{ display: "block", marginBottom: 12 }}>
        <input type="checkbox" checked={showResolved} onChange={(e) => setShowResolved(e.target.checked)} style={{ marginRight: 6 }} />
        Zobrazit vyřešené
      </label>
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{
            backgroundColor: item.resolved ? "#dcedc8" : "white",
            marginBottom: 8,
            borderRadius: 4,
            display: "flex",
            alignItems: "center",
            padding: "8px 12px",
            boxShadow: "inset 0 0 5px rgba(0,0,0,0.05)"
          }}>
            <input type="checkbox" checked={item.resolved} onChange={() => toggleResolved(item.id)} />
            <span style={{
              marginLeft: 12,
              textDecoration: item.resolved ? "line-through" : "none",
              flexGrow: 1
            }}>
              {item.name}
            </span>
            <button onClick={() => removeItem(item.id)} style={{
              backgroundColor: "#f44336",
              color: "white",
              border: "none",
              borderRadius: 4,
              padding: "6px 12px",
              cursor: "pointer"
            }}>
              🗑
            </button>
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", marginTop: 12 }}>
        <input
          type="text"
          value={newItemName}
          placeholder="Přidat položku"
          onChange={(e) => setNewItemName(e.target.value)}
          style={{ flexGrow: 1, padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
        />
        <button onClick={addItem} style={{
          marginLeft: 8,
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: 4,
          cursor: "pointer"
        }}>
          Přidat položku
        </button>
      </div>
    </section>
  );
}
