import { useEffect, useState } from "react";

function Farmasi({ visitId, setPage }) {
  const [form, setForm] = useState({
    medicine_name: "",
    dosage: "",
    quantity: "",
    notes: "",
  });

  const [prescriptions, setPrescriptions] = useState([]);

  // =========================
  // FETCH OBAT PER VISIT
  // =========================
  const fetchPrescriptions = async () => {
    const res = await fetch(
      `http://127.0.0.1:8000/prescriptions/${visitId}`
    );
    const data = await res.json();
    setPrescriptions(data);
  };

  useEffect(() => {
    if (visitId) {
      fetchPrescriptions();
    }
  }, [visitId]);

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // SUBMIT OBAT
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      await fetch("http://127.0.0.1:8000/prescriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visit_id: visitId,
          medicine_name: form.medicine_name,
          dosage: form.dosage,
          quantity: Number(form.quantity),
          notes: form.notes,
        }),
      });
  
      alert("Farmasi berhasil disimpan ✅");
  
      // RESET FORM
      setForm({
        medicine_name: "",
        dosage: "",
        quantity: "",
        notes: "",
      });
  
      // REFRESH DATA OBAT
      fetchPrescriptions();
  
      // ❌ JANGAN redirect di sini
  
    } catch (err) {
      console.error(err);
      alert("Gagal simpan farmasi ❌");
    }
  };

  if (!visitId) {
    return <p>Pilih visit terlebih dahulu</p>;
  }

  return (
    <div style={{ color: "black" }}>
      <h2>Farmasi</h2>
  
      {/* FORM INPUT OBAT */}
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="medicine_name"
          placeholder="Nama Obat"
          value={form.medicine_name}
          onChange={handleChange}
          required
        />
  
        <input
          type="text"
          name="dosage"
          placeholder="Dosis (misal: 3x1)"
          value={form.dosage}
          onChange={handleChange}
          required
        />
  
        <input
          type="number"
          name="quantity"
          placeholder="Jumlah"
          value={form.quantity}
          onChange={handleChange}
          required
        />
  
        <input
          type="text"
          name="notes"
          placeholder="Catatan (opsional)"
          value={form.notes}
          onChange={handleChange}
        />
  
        <button type="submit">Tambah Obat</button>
      </form>
  
      {/* TABEL DAFTAR OBAT */}
      <table
        border="1"
        cellPadding="10"
        style={{
          borderCollapse: "collapse",
          backgroundColor: "white",
          color: "black",
        }}
      >
        <thead style={{ backgroundColor: "#f0f0f0" }}>
          <tr>
            <th>Nama Obat</th>
            <th>Dosis</th>
            <th>Jumlah</th>
            <th>Catatan</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.map((p) => (
            <tr key={p.id}>
              <td>{p.medicine_name}</td>
              <td>{p.dosage}</td>
              <td>{p.quantity}</td>
              <td>{p.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
  
      {/* TOMBOL KE KASIR */}
      {prescriptions.length > 0 && (
       <button
       onClick={() => {
         console.log("KLIK KE KASIR");
         setPage("payments");
       }}
     >
       Ke Kasir
     </button>
      )}
    </div>
  );
}


export default Farmasi;