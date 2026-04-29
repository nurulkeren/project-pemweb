import { useEffect, useState } from "react";

function Examination({ visitId, noRm, patName, patGender, onClose }) {
  const [form, setForm] = useState({
    complaint: "",
    diagnosis: "",
    treatment: "",
    notes: "",
  });

  if (!visitId) {
    return <p>Pilih visit terlebih dahulu</p>;
  }

  const fetchExamination = async () => {
    const res = await fetch(`http://127.0.0.1:8000/examinations/${visitId}`);
    const data = await res.json();
    if (data) setForm(data);
  };

  useEffect(() => {
    fetchExamination();
  }, [visitId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://127.0.0.1:8000/examinations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        visit_id: visitId,
        ...form,
        medications: medications,
        }),
    });

    alert("Pemeriksaan disimpan");
    onClose(); // 🔥 close modal after save
};

// =========== MEDICATION (order obat ke farmasi) ==========
const [medications, setMedications] = useState([]);
const [availableMeds, setAvailableMeds] = useState([]);
const [selectedMedId, setSelectedMedId] = useState("");

// useEffect(() => {
//   const fetchMeds = async () => {
//     const res = await fetch("http://127.0.0.1:8000/medications");
//     const data = await res.json();
//     setAvailableMeds(data);
//   };

//   fetchMeds();
// }, []);

useEffect(() => {
  const fetchMeds = async () => {
    setAvailableMeds(
        [
            { id: 1, name: "Paracetamol 500Mg", satuan: "tablet" },
            { id: 2, name: "Amoxicillin 500Mg", satuan: "capsule" }
        ]
    );
  };

  fetchMeds();
}, []);
// ==========================================================

  return (
    <div className="modal-overlay">
  <div className="modal large">

    <div className="modal-header">
      <div>
    <h2>Pemeriksaan Dokter</h2>
    <p className="modal-subtitle">
      No. RM: {noRm} | Nama: {patName} | Gender: {patGender}
    </p>
  </div>
      <button onClick={onClose}>✕</button>
    </div>

    <div className="modal-body">
      <form onSubmit={handleSubmit}>
        <textarea
          name="complaint"
          placeholder="Keluhan"
          value={form.complaint}
          onChange={handleChange}
          required
        />

        <textarea
          name="diagnosis"
          placeholder="Diagnosis"
          value={form.diagnosis}
          onChange={handleChange}
          required
        />

        <textarea
          name="treatment"
          placeholder="Tindakan"
          value={form.treatment}
          onChange={handleChange}
          required
        />

        <textarea
          name="notes"
          placeholder="Catatan Dokter"
          value={form.notes}
          onChange={handleChange}
        />

        <h3>Obat</h3>

        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <select style={{width:"100%"}}
            value={selectedMedId}
            onChange={(e) => setSelectedMedId(e.target.value)}
        >
            <option value="">-- Pilih Obat --</option>
            {availableMeds.map((med) => (
            <option key={med.id} value={med.id}>
                {med.name}
            </option>
            ))}
        </select>

        <button
            type="button"
            onClick={() => {
            if (!selectedMedId) return;

            const selectedMed = availableMeds.find(
                (m) => m.id === Number(selectedMedId)
            );

            setMedications([
                ...medications,
                {
                id_obat: selectedMed.id,
                nama_obat: selectedMed.name,
                qty: 1,
                satuan: selectedMed.satuan,
                },
            ]);

            setSelectedMedId("");
            }}
        >
            Tambah
        </button>
        </div>

        {medications.length > 0 && (
        <table>
            <thead>
            <tr>
                <th>Nama Obat</th>
                <th>Qty</th>
                <th>Satuan</th>
                <th>Action</th>
            </tr>
            </thead>
            <tbody>
            {medications.map((med, index) => (
                <tr key={index}>
                <td>{med.nama_obat}</td>

                <td>
                    <input
                    type="number"
                    value={med.qty}
                    min="1"
                    onChange={(e) => {
                        const updated = [...medications];
                        updated[index].qty = Number(e.target.value);
                        setMedications(updated);
                    }}
                    style={{ width: "60px" }}
                    />
                </td>

                <td>{med.satuan}</td>

                <td>
                    <button type="button" className="btn btn-danger"
                    onClick={() => {
                        setMedications(
                        medications.filter((_, i) => i !== index)
                        );
                    }}
                    > Hapus </button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        )}

        <div className="modal-actions">
          <button type="button" onClick={onClose}>
            Tutup
          </button>
          <button type="submit" className="btn btn-success">
            Simpan
          </button>

        </div>
      </form>
    </div>

  </div>
</div>

);
}

export default Examination;