import { useEffect, useState } from "react"

function Tariffs() {
  const [tariffs, setTariffs] = useState([])

  useEffect(() => {
    fetch("http://127.0.0.1:8000/tariffs")
      .then(res => res.json())
      .then(data => setTariffs(data))
  }, [])

  return (
    <div>
      <h2>Master Tarif</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tindakan</th>
            <th>Tarif</th>
          </tr>
        </thead>

        <tbody>
          {tariffs.map(t => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.nama_tindakan}</td>
              <td>{t.tarif}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Tariffs