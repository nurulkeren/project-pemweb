import { useEffect, useState } from "react";

function FarmasiList({ setPage, setSelectedVisitId }) {
  const [visits, setVisits] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/visits")
      .then(res => res.json())
      .then(data => setVisits(data));
  }, []);

  return (
    <div>
      <h2>Farmasi</h2>

      <table>
        <thead>
          <tr>
            <th>ID Visit</th>
            <th>No RM</th>
            <th>Tanggal</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {visits.map(v => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.no_rm}</td>
              <td>{v.visit_date}</td>
              <td>
                <button
                  onClick={() => {
                    setSelectedVisitId(v.id);
                    setPage("farmasi-form");
                  }}
                >
                  Kelola Obat
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FarmasiList;