import React from "react";

export default function MockUpDataFailModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div style={{
      position: "fixed",
      left: 0, top: 0,
      width: "100vw", height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "rgba(0,0,0,0.25)",
      zIndex: 100
    }}>
      <div style={{
        background: "#fff",
        borderRadius: 8,
        padding: 24,
        maxWidth: 320,
        boxShadow: "0 2px 16px rgba(0,0,0,0.2)",
        textAlign: "center"
      }}>
        <h2 style={{ marginBottom: 16, color: "#c00" }}>Chyba</h2>
        <p>
          Snažíte se otevřít seznam, který není v mockup datech - ShoppingListDetail route<br /> 
          tento seznam nelze zobrazit ani upravit.
        </p>
        <button
          onClick={onClose}
          style={{
            marginTop: 20,
            padding: "8px 20px",
            backgroundColor: "#2877ff",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Zavřít
        </button>
      </div>
    </div>
  );
}
