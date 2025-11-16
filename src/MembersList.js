import React, { useState } from "react";

export default function MembersList({ members, currentUserId, isOwner, ownerId, setList, leaveList }) {
  const [newMemberName, setNewMemberName] = useState("");

  const addMember = () => {
    if (!newMemberName.trim()) return;
    if (members.some((m) => m.name === newMemberName.trim())) return;

    const newId = "user" + (members.length + 1);
    setList(prev => ({
      ...prev,
      members: [...prev.members, { id: newId, name: newMemberName.trim() }]
    }));
    setNewMemberName("");
  };

  const removeMember = (id) => {
    if (id === ownerId) return;
    setList(prev => ({
      ...prev,
      members: prev.members.filter(m => m.id !== id)
    }));
  };

  return (
    <section style={{ marginBottom: 30, padding: 16, border: "1px solid #ddd", borderRadius: 8, backgroundColor: "#f9f9f9" }}>
      <h3>Členové seznamu</h3>
      <ul style={{ listStyle: "none", paddingLeft: 0 }}>
        {members.map(member => (
          <li key={member.id} style={{
            marginBottom: 8,
            padding: 8,
            backgroundColor: member.id === currentUserId ? "#e3f2fd" : "white",
            display: "flex",
            alignItems: "center",
            borderRadius: 4,
            boxShadow: "inset 0 0 5px rgba(0,0,0,0.05)"
          }}>
            <span>{member.name}</span>
            {member.id === ownerId ? (
              <span style={{ marginLeft: "auto", color: "#777", fontStyle: "italic" }}>Vlastník</span>
            ) : isOwner ? (
              <button onClick={() => removeMember(member.id)} style={{
                marginLeft: "auto",
                backgroundColor: "#f44336",
                color: "white",
                border: "none",
                borderRadius: 4,
                padding: "5px 10px",
                cursor: "pointer"
              }}>Odebrat</button>
            ) : member.id === currentUserId ? (
              <button onClick={leaveList} style={{
                marginLeft: "auto",
                backgroundColor: "#ff7961",
                color: "white",
                border: "none",
                borderRadius: 4,
                padding: "5px 10px",
                cursor: "pointer"
              }}>Odejít ze seznamu</button>
            ) : null}
          </li>
        ))}
      </ul>

      {isOwner && (
        <div style={{ marginTop: 16, display: "flex" }}>
          <input
            type="text"
            value={newMemberName}
            placeholder="Přidat člena"
            onChange={(e) => setNewMemberName(e.target.value)}
            style={{ flexGrow: 1, padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
          />
          <button onClick={addMember} style={{ marginLeft: 8, padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
            Přidat
          </button>
        </div>
      )}
    </section>
  );
}
