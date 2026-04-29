import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Patients from "./components/Patients";
import Visits from "./components/Visits";
import Payments from "./components/Payments";
import Examination from "./components/Examination";
import ExaminationList from "./components/ExaminationList";
import FarmasiList from "./components/FarmasiList";
import Farmasi from "./components/Farmasi";
import Doctors from "./pages/Doctors"
import Medicines from "./pages/Medicines"
import Tariffs from "./pages/Tariffs"
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedVisitId, setSelectedVisitId] = useState(null);

  return (
    <div className="app">
      <Sidebar setPage={setPage} />

      <div className="main-content">
        {page === "dashboard" && <Dashboard />}
        {page === "patients" && <Patients />}
        {page === "doctors" && <Doctors />}
        {page === "medicines" && <Medicines />}
        {page === "tariffs" && <Tariffs />} 

        {page === "visits" && (
          <Visits
            setPage={setPage}
            setSelectedVisitId={setSelectedVisitId}
          />
        )}

        {page === "examination" && (
          <ExaminationList
            setPage={setPage}
            setSelectedVisitId={setSelectedVisitId}
          />
        )}

        {page === "examination-form" && (
          <Examination visitId={selectedVisitId} />
        )}

        {page === "farmasi" && (
          <FarmasiList
            setPage={setPage}
            setSelectedVisitId={setSelectedVisitId}
          />
        )}

        {page === "farmasi-form" && (
          <Farmasi
            visitId={selectedVisitId}
            setPage={setPage}
          />
        )}

        {page === "payments" && (
          <Payments visitId={selectedVisitId} />
        )}
          
      </div>
    </div>
  );
}

export default App;