import { useEffect, useState } from "react";
import Examination from "./Examination";

function ExaminationList() {
  const [visits, setVisits] = useState([]);
  const [selectedVisitId, setSelectedVisitId] = useState(null);
  const [selectedNoRM, setSelectedNoRM] = useState(null);
  const [selectedPatName, setSelectedPatName] = useState(null);
  const [selectedPatGender, setSelectedPatGender] = useState(null);

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/visits")
//       .then(res => res.json())
//       .then(data => setVisits(data));
//   }, []);

// =================== DUMMY DATA =====================
// ==============replace with real data from API=======
useEffect(() => {
  setVisits([
    { id:1, no_rm:10011, nama_pasien:"John Doe", gender:"M", visit_date:"2026-03-04", "status":"open" },
    { id:2, no_rm:10012, nama_pasien:"Jane Doe", gender:"F", visit_date:"2026-03-04", "status":"on-progress"},
    { id:3, no_rm:10411, nama_pasien:"Ronan Doyle", gender:"M", visit_date:"2026-03-04", "status":"close" }
  ]);
}, []);
// =====================================================

  return (
  <div style={{ padding: "24px", background: "#f5f7fa", minHeight: "100vh" }}>
    <h2 style={{ marginBottom: "20px" }}>Daftar Pemeriksaan</h2>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
        gap: "20px"
      }}
    >
      {visits.map((v,index) => {
        // Gender badge color
        const genderColor =
          v.gender === "M" ? "#1976d2" : "#c2185b";

        const statusMap = {
            "open": { color: "#f57c00", label: "Waiting" },
            "on-progress": { color: "#1976d2", label: "On Progress" },
            "close": { color: "#2e7d32", label: "Completed" }
        };

        const buttonLabelExam = {
            "open": {label: "Start Examination"},
            "on-progress": {label: "Continue Examination"},
            "close": {label: "Done"},
        }

        const buttonExamConfig = buttonLabelExam[v.status] || {
            label:"unknown"
        }

        const statusConfig = statusMap[v.status] || {
            color: "#9e9e9e",
            label: "Unknown"
        };

        return (
    <div
      key={v.id}
      style={{
        background: "#fff",
        borderRadius: "14px",
        padding: "20px",
        boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
        borderLeft: `6px solid ${statusConfig.color}`
      }}
    >
      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "12px"
      }}>
        <div>
            <h3 style={{ margin: 0 }}>{index + 1}. {v.nama_pasien}</h3>
          <small style={{ color: "#666" }}>
            No RM: {v.no_rm}
          </small>
        </div>

        {/* Gender Badge */}
        <span
          style={{
            padding: "6px 10px",
            borderRadius: "20px",
            background: v.gender === "M" ? "#1976d2" : "#c2185b",
            color: "#fff",
            fontSize: "12px"
          }}
        >
          {v.gender === "M" ? "Male" : "Female"}
        </span>
      </div>

      {/* Info */}
      
      <p style={{ margin: "4px 0" }}>
        Tanggal: {v.visit_date}
      </p>

      {/* Status Badge */}
      <div style={{ marginTop: "10px" }}>
        <span
          style={{
            padding: "6px 12px",
            borderRadius: "20px",
            background: statusConfig.color,
            color: "#fff",
            fontSize: "12px"
          }}
        >
          {statusConfig.label}
        </span>
      </div>

      {/* Button */}
      <button
      disabled={v.status === "close"}
        style={{
          marginTop: "16px",
          width: "100%",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          background: v.status === "close" ? "#9e9e9e" : "#1976d2",
          color: "#fff",
          fontWeight: "600",
          cursor: "pointer"
        }}
        // onClick={() => {
        //   setSelectedVisitId(v.id);
        //   setPage("examination-form");
        // }}
        onClick={() => {
            setSelectedVisitId(v.id)
            setSelectedNoRM(v.no_rm)
            setSelectedPatName(v.nama_pasien)
            setSelectedPatGender(v.gender)
        }}
      >
        {buttonExamConfig.label}
      </button>
    </div>
  );
      })}
    </div>
    {selectedVisitId && (
  <Examination
    visitId={selectedVisitId}
    noRm={selectedNoRM}
    patGender={selectedPatGender}
    patName={selectedPatName}
    onClose={() => setSelectedVisitId(null)}
  />
)}
  </div>

  
);
}

export default ExaminationList;