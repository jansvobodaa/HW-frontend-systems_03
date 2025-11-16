import React from "react";
import { useNavigate } from "react-router-dom";

const DashboardReturn = () => {
  const navigate = useNavigate();

  const handleBackToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Dashboard Return</h2>
      <p> Opustil jste nakupni seznam</p>
      <button onClick={handleBackToDashboard} style={{ padding: "10px 20px", fontSize: "16px" }}>
        Zpět na Dashboard
      </button>
    </div>
  );
};

export default DashboardReturn;
