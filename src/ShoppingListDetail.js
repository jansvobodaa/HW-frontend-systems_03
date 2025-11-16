import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import ListHeader from "./ListHeader";
import MembersList from "./MembersList";
import ItemsList from "./ItemsList";

const mockLists = [
  {
    id: "1",
    name: "Nákup na víkend",
    owner: { id: "user1", name: "Jan Novák" },
    members: [
      { id: "user1", name: "Jan Novák" },
      { id: "user2", name: "Petra Dvořáková" },
      { id: "user", name: "Jan Svoboda" }
    ],
    items: [
      { id: "item1", name: "Chleba", resolved: false },
      { id: "item2", name: "Mléko", resolved: true }
    ]
  },
  {
    id: "2",
    name: "Pracovní nákup",
    owner: { id: "user", name: "Jan Svoboda" },
    members: [
      { id: "user", name: "Jan Svoboda" },
      { id: "user3", name: "Lukáš Procházka" }
    ],
    items: [
      { id: "item3", name: "Papíry", resolved: false },
      { id: "item4", name: "Fixy", resolved: false }
    ]
  },
  {
    id: "3",
    name: "seznam",
    owner: { id: "user", name: "Jan Svoboda" },
    members: [
      { id: "user", name: "Jan Svoboda" }
    ],
    items: [
      { id: "item3", name: "Papíry", resolved: false },
      { id: "item4", name: "Fixy", resolved: false }
    ]
  },
  {
    id: "4",
    name: "Tento seznam simuluje vytvoření nového seznamu na route s přehledem nákupních seznamů ",
    owner: { id: "user", name: "Jan Svoboda" },
    members: [
      { id: "user", name: "Jan Svoboda" }
    ],
    items: [
      { id: "item3", name: "Papíry", resolved: false },
      { id: "item4", name: "Fixy", resolved: false }
    ]
  }
];

export default function ShoppingListDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const currentUserId = location.state?.currentUserId || "user4";

  const [list, setList] = useState(null);
  const [listName, setListName] = useState("");
  const [editName, setEditName] = useState(false);
  const [showResolved, setShowResolved] = useState(true);
  const [newMemberName, setNewMemberName] = useState("");
  const [newItemName, setNewItemName] = useState("");

  useEffect(() => {
    const found = mockLists.find((l) => l.id === id);
    if (!found) {
      navigate("/dashboard");
      return;
    }
    const isMember =
      found.owner.id === currentUserId ||
      found.members.some((m) => m.id === currentUserId);
    if (!isMember) {
      navigate("/dashboard");
      return;
    }
    setList(found);
    setListName(found.name);
  }, [id, currentUserId, navigate]);

  if (!list) return <p>Načítám seznam...</p>;

  const isOwner = list.owner.id === currentUserId;

  const updateListName = (newName) => {
    setList((prev) => ({ ...prev, name: newName }));
    setListName(newName);
  };

  const filteredItems = list.items.filter(item => showResolved || !item.resolved);


  const addMember = () => {
    if (!newMemberName.trim()) return;
    if (list.members.some(m => m.name === newMemberName.trim())) return;
    const newId = "user" + Date.now();
    setList(prev => ({
      ...prev,
      members: [...prev.members, { id: newId, name: newMemberName.trim() }]
    }));
    setNewMemberName("");
  };


  const removeMember = (memberId) => {
    if (memberId === list.owner.id) return;
    setList(prev => ({
      ...prev,
      members: prev.members.filter(m => m.id !== memberId)
    }));
  };

  const leaveList = () => {
    setList(prev => ({
      ...prev,
      members: prev.members.filter(m => m.id !== currentUserId)
    }));
    navigate("/dashboard-return");
  };


  const addItem = () => {
    if (!newItemName.trim()) return;
    const newId = "item" + Date.now();
    setList(prev => ({
      ...prev,
      items: [...prev.items, { id: newId, name: newItemName.trim(), resolved: false }]
    }));
    setNewItemName("");
  };


  const removeItem = (itemId) => {
    setList(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));
  };


  const toggleResolved = (itemId) => {
    setList(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === itemId ? { ...item, resolved: !item.resolved } : item
      )
    }));
  };

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "40px auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
        boxShadow: "0 0 15px rgba(0,0,0,0.1)",
        borderRadius: 8,
        backgroundColor: "#fff"
      }}
    >
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          marginBottom: 20,
          backgroundColor: "#607d8b",
          color: "white",
          border: "none",
          padding: "8px 16px",
          borderRadius: 4,
          cursor: "pointer"
        }}
      >
        ← Zpět na dashboard
      </button>

      <ListHeader
        listName={listName}
        isOwner={isOwner}
        editName={editName}
        setEditName={setEditName}
        onSave={updateListName}
        ownerName={list.owner.name}
      />

      <MembersList
        members={list.members}
        currentUserId={currentUserId}
        isOwner={isOwner}
        ownerId={list.owner.id}
        setList={setList}              
        leaveList={leaveList}
        addMember={addMember}
        removeMember={removeMember}  
        newMemberName={newMemberName}
        setNewMemberName={setNewMemberName}
      />

      <ItemsList
        items={filteredItems}         
        showResolved={showResolved}
        setShowResolved={setShowResolved}
        toggleResolved={toggleResolved}
        removeItem={removeItem}
        addItem={addItem}
        newItemName={newItemName}
        setNewItemName={setNewItemName}
      />
    </div>
  );
}
