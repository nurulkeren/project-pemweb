import { useEffect, useState } from "react"

function Doctors() {
  const [doctors, setDoctors] = useState([])

  useEffect(() => {
    fetch("http://127.0.0.1:8000/doctors")
      .then(res => res.json())
      .then(data => setDoctors(data))
  }, [])

  return (
    <div>
      <h2>Master Dokter</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama Dokter</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map(d => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.nama_dokter}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Doctors