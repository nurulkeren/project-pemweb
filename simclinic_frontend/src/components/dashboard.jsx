import { useEffect, useState } from "react";

function Dashboard() {
  return (
    <div style={{width: "100%"}}>
      <h1 style={{ marginBottom: "20px" }}>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Patients</p>
          <h2>7</h2>
        </div>

        <div className="stat-card">
          <p>Total Visits</p>
          <h2>5</h2>
        </div>

        <div className="stat-card">
          <p>Total Payments</p>
          <h2>4</h2>
        </div>

        <div className="stat-card">
          <p>Total Income</p>
          <h2>Rp 340.000</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;