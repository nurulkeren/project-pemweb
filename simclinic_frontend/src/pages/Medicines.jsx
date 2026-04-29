import { useEffect, useState } from "react"

function Medicines() {
  const [medicines, setMedicines] = useState([])

  useEffect(() => {
    fetch("http://127.0.0.1:8000/medicines")
      .then(res => res.json())
      .then(data => setMedicines(data))
  }, [])

  return (
    <div>
      <h2>Master Obat</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Obat</th>
            <th>Satuan</th>
            <th>Harga</th>
          </tr>
        </thead>

        <tbody>
          {medicines.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.nama_obat}</td>
              <td>{m.satuan}</td>
              <td>{m.harga_jual}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Medicines