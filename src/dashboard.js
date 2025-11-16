import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DeleteModal from "./deleteModal";
import NewShoppingList from "./newShoppingList";
import EditNameModal from "./editNameModal";
import FailModalOpen from "./failModalOpen";
import ShoppingListArrayDisplay from "./shoppingListArrayDisplay";

const initialLists = [
  {
    id: "1",
    name: "Nákup na víkend",
    owner: { id: "user1", name: "Jan Novák" },
    archived: false,
    active: true,
    members: [
      { id: "user1", name: "Jan Novák" },
      { id: "user2", name: "Petra Dvořáková" },
      { id: "user", name: "Jan Svoboda" }
    ]
  },
  {
    id: "2",
    name: "Pracovní nákup",
    owner: { id: "user", name: "Jan Svoboda" },
    archived: false,
    active: true,
    members: [
      { id: "user", name: "Jan Svoboda" },
      { id: "user3", name: "Lukáš Procházka" }
    ]
  },
  {
    id: "3",
    name: "seznam",
    owner: { id: "user", name: "Jan Svoboda" },
    archived: true,
    active: false,
    members: [
      { id: "user", name: "Jan Svoboda" }
    ]
  }
];

const userLogin = "user";
const userLoginName = "Jan Svoboda";

export default function Dashboard() {
  const navigate = useNavigate();
  const [lists, setLists] = useState(initialLists);
  const [showArchived, setShowArchived] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [failModalOpen, setFailModalOpen] = useState(false);
  const selectedList = lists.find(l => l.id === editId);

  // PROVIZORNÍ ŘEŠENÍ: Podmínka id <= 4 simuluje kontrolu existence v mock datech
  const goToList = (id) => {
    const found = lists.some(list => list.id === id);
    if (id <= 4) {
      if (found) {
        navigate(`/shopping-list/${id}`, { state: { currentUserId: userLogin } });
      } else {
        setFailModalOpen(true);
      }
    } else {
      setFailModalOpen(true);
    }
  };

  const handleCreate = (name) => {
    const maxId = lists.reduce((max, item) => Math.max(max, Number(item.id)), 0);
    const newId = (maxId + 1).toString();
    setLists([...lists, {
      id: newId,
      name,
      owner: { id: userLogin, name: userLoginName },
      archived: false,
      active: true,
      members: [{ id: userLogin, name: userLoginName }],
    }]);
    setOpenAdd(false);
  };

  const handleDelete = () => {
    setLists(lists => lists.filter(l => l.id !== deleteId));
    setDeleteId(null);
  };

  const handleEditName = (newName) => {
    setLists(lists =>
      lists.map(l => l.id === editId ? { ...l, name: newName } : l)
    );
    setEditId(null);
  };

  const toggleArchiveList = (id) => {
  setLists(lists =>
    lists.map(l =>
      l.id === id ? { ...l, archived: !l.archived, active: l.archived } : l
    )
  );
};



  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h2>Přehled nákupních seznamů</h2>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 22, gap: 10 }}>
        <label>
          <input type="checkbox" checked={showArchived} onChange={e => setShowArchived(e.target.checked)} />
          Zobrazit archivované
        </label>
        <button onClick={() => setOpenAdd(true)}
          style={{
            marginLeft: "auto", padding: "8px 18px",
            background: "#2877ff", color: "#fff",
            border: "none", borderRadius: 5,
            fontWeight: 500, cursor: "pointer"
          }}>
          + Nový seznam
        </button>
      </div>

      <ShoppingListArrayDisplay
        lists={lists}
        goToList={goToList}
        userLogin={userLogin}
        setEditId={setEditId}
        setDeleteId={setDeleteId}
        showArchived={showArchived}
        toggleArchiveList={toggleArchiveList}
      />

      <DeleteModal open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
      <NewShoppingList open={openAdd} onClose={() => setOpenAdd(false)} onCreate={handleCreate} />
      <EditNameModal open={!!editId} initialName={selectedList?.name} onClose={() => setEditId(null)} onSubmit={handleEditName} />
      <FailModalOpen open={failModalOpen} onClose={() => setFailModalOpen(false)} />
    </div>
  );
}
