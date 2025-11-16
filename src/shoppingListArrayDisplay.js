import React from "react";

export default function ShoppingListArrayDisplay({
  lists,
  goToList,
  userLogin,
  setEditId,
  setDeleteId,
  showArchived,
  toggleArchiveList
}) {
  const visibleLists = lists.filter(l => showArchived || !l.archived);

  return (
    <div style={{
      display: "grid",
      gap: 20,
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))"
    }}>
      {visibleLists.map(list => (
        <div key={list.id} style={{
          background: "#fff",
          borderRadius: 10,
          boxShadow: "0 1px 6px #0001",
          padding: 16,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 125
        }}>
          <div onClick={() => goToList(list.id)} style={{ cursor: "pointer" }}>
            <h3 style={{ margin: "0 0 6px", fontSize: 20 }}>{list.name}</h3>
            <div style={{ fontSize: 13, color: "#666", marginBottom: 5 }}>
              Vlastník: {list.owner.name}
            </div>
            <div style={{ fontSize: 13, color: "#999" }}>
              Členové: {list.members.map(m => m.name).join(", ")}
            </div>
            {!list.archived
              ? <span style={{
                display: "inline-block",
                background: "#d5fbe7",
                color: "#288d3a",
                padding: "2px 8px",
                borderRadius: 6,
                fontSize: 13,
                marginTop: 7
              }}>✓ Aktivní</span>
              : <span style={{
                display: "inline-block",
                background: "#eee",
                color: "#444",
                padding: "2px 8px",
                borderRadius: 6,
                fontSize: 13,
                marginTop: 7
              }}>🖉 Archivováno</span>
            }
          </div>
          <div style={{
            display: "flex",
            gap: 10,
            marginTop: 12,
            justifyContent: "flex-end"
          }}>
            {list.owner.id === userLogin && (
              <button
                onClick={() => setEditId(list.id)}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18 }}
              >🖊️</button>
            )}
            {list.owner.id === userLogin && (
            <button
              onClick={() => {
                toggleArchiveList(list.id);
              }}
              style={{ background: "none", border: "none", color: "#007acc", cursor: "pointer", fontSize: 18 }}
            >
              📥
            </button>
          )}

            {list.owner.id === userLogin && (
              <button
                onClick={() => setDeleteId(list.id)}
                style={{ background: "none", border: "none", color: "#c00", cursor: "pointer", fontSize: 18 }}
              >🗑️</button>
            )}
          
          </div>
        </div>
      ))}
    </div>
  );
}
