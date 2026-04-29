import { useState } from "react";

function Payments({ visitId }) {

  // 🔴 GUARD: kalau user belum pilih visit
  if (!visitId) {
    return <p>Pilih visit terlebih dahulu</p>;
  }

  const [form, setForm] = useState({
    consultation_fee: "",
    medicine_fee: "",
    payment_method: "Cash",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const res = await fetch("http://127.0.0.1:8000/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          visit_id: visitId,
          consultation_fee: Number(form.consultation_fee),
          medicine_fee: Number(form.medicine_fee),
          payment_method: form.payment_method,
        }),
      });
  
      const data = await res.json();
  
      if (!res.ok) {
        alert(data.detail || "Payment gagal ❌");
        return;
      }
  
      alert("Payment berhasil ✅");
  
      // reset form
      setForm({
        consultation_fee: "",
        medicine_fee: "",
        payment_method: "Cash",
      });
  
    } catch (error) {
      console.error("Error payment:", error);
      alert("Server error ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payment</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          name="consultation_fee"
          placeholder="Biaya Konsultasi"
          value={form.consultation_fee}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="medicine_fee"
          placeholder="Biaya Obat"
          value={form.medicine_fee}
          onChange={handleChange}
          required
        />

        <select
          name="payment_method"
          value={form.payment_method}
          onChange={handleChange}
        >
          <option value="Cash">Cash</option>
          <option value="Transfer">Transfer</option>
          <option value="QRIS">QRIS</option>
        </select>

        <button type="submit">Bayar</button>
      </form>
    </div>
  );
}

export default Payments;