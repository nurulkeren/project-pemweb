import { useEffect, useState } from "react";

function Visits({ setPage, setSelectedVisitId }) {
  const [visits, setVisits] = useState([]);
  const [visitId, setEditingId] = useState(null);
  const [patients, setPatients] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    no_rm: "",
    visit_date: "",
    complaint: "",
    doctor_name: "",
    guarantor: "Pribadi",
  });

  // 🔹 ambil data visits
  const fetchVisits = () => {
    fetch("http://127.0.0.1:8000/visits-status")
      .then((res) => res.json())
      .then((data) => setVisits(data));
  };

  // 🔹 ambil data patients (untuk no_rm)
  const fetchPatients = () => {
    fetch("http://127.0.0.1:8000/patients")
      .then((res) => res.json())
      .then((data) => setPatients(data));
  };

  useEffect(() => {
    fetchVisits();
    fetchPatients();
  }, []);

  // 🔹 submit visit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.no_rm) {
      alert("Pilih pasien terlebih dahulu");
      return;
    }

    await fetch("http://127.0.0.1:8000/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    // reset
    setForm({
      no_rm: "",
      visit_date: "",
      complaint: "",
      doctor_name: "",
      guarantor: "Pribadi",
    });

    fetchVisits();
  };

  return (
    <div style={{ padding: "20px", color: "#000" }}>
      <h2>Encounter (Kunjungan)</h2>

      <input type="text" name="cariNIK" placeholder="NIK"/>
      <input type="text" name="cariNama" placeholder="Name"/>
      <button type="button" className="btn btn-info">Cari</button>
      <button type="button" className="btn btn-primary" onClick={() => setShowModal(true)}>Tambah Encounter</button>

        {/*==== custom padding ====*/}
      <div style={{padding:"20px"}}></div>
      {/* ===================== */}

      {/* ===== TABEL VISITS ===== */}
      <table width="100%" border="1">
      <thead>
      <tr>
        <th>ID</th>
        <th>No RM</th>
        <th>Tanggal</th>
        <th>Dokter</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
  {visits.map((v) => (
    <tr key={v.id}>
      <td>{v.id}</td>
      <td>{v.no_rm}</td>
      <td>{v.visit_date}</td>
      <td>{v.doctor_name}</td>

      {/* STATUS */}
      <td>{v.status}</td>

      {/* ACTION */}
      <td>
        {v.status === "Belum Diperiksa" && (
          <button
          className="btn btn-warning"
          onClick={() => {
            setSelectedVisitId(v.id);
            setPage("examination-form");
          }}
        >
          Pemeriksaan
        </button>
        )}

        {v.status === "Sudah Diperiksa" && (
          <button
          className="btn btn-success"
          onClick={() => {
            setSelectedVisitId(v.id);
            setPage("farmasi-form");
          }}
        >
          Farmasi
        </button>
        )}

        {v.status === "Sudah Dibayar" && (
          <span>✔ Selesai</span>
        )}
      </td>
    </tr>
  ))}
</tbody>
      </table>
      {showModal && (
  <div className="modal-overlay">
    <div className="modal large">
        <div className="modal-header">
            <h3>{visitId ? "Update Encounter" : "Add Encounter"}</h3>
            <button onClick={()=>setShowModal(false)}>✕</button>
        </div>
        <div className="modal-body">
            {/* ===== FORM VISIT ===== */}
            <form onSubmit={handleSubmit}>
                <label>Pasien</label>
                <select style={{padding:"10px", width:"100%"}}
                value={form.no_rm}
                onChange={(e) => setForm({ ...form, no_rm: e.target.value })}
                >
                <option value="">-- Pilih Pasien --</option>
                {patients.map((p) => (
                    <option key={p.no_rm} value={p.no_rm}>
                    {p.no_rm} - {p.name}
                    </option>
                ))}
                </select>

                <br/>
                <br/>

                <label>Tanggal Kunjungan</label>
                <input
                style={{width:"100%"}}
                type="date"
                value={form.visit_date}
                onChange={(e) =>
                    setForm({ ...form, visit_date: e.target.value })
                }
                required
                />

                <br/>
                <br/>

                <label>Nama Dokter</label>
                <input
                style={{width:"100%"}}
                value={form.doctor_name}
                onChange={(e) =>
                    setForm({ ...form, doctor_name: e.target.value })
                }
                />

                <br/>
                <br/>

                <label>Keluhan</label>
                <textarea style={{width:"100%"}}
                value={form.complaint}
                onChange={(e) =>
                    setForm({ ...form, complaint: e.target.value })
                }
                />

                
                <div className="modal-actions">
                    <button type="button" className="btn btn-danger" onClick={()=>setShowModal(false)}>Cancel</button>
                    <button type="submit" className="btn btn-success">Simpan</button>
                </div>
            </form>
        </div>
    </div>
  </div>
)}
    </div>
  );
}

export default Visits;