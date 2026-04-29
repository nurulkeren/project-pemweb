import { useEffect, useState } from "react";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    nik:"",
    name: "",
    birth_date: "",
    gender: "",
    address: "",
    phone: "",
  });
  const [editingId, setEditingId] = useState(null);

  const [showModal, setShowModal] = useState(false);

  const API_URL = "http://127.0.0.1:8000/patients";

  // ==============================
  // FETCH DATA
  // ==============================
  const fetchPatients = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setPatients(data);
    } catch (error) {
      console.error("Error fetching patients:", error);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ==============================
  // HANDLE INPUT
  // ==============================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ==============================
  // ADD & UPDATE
  // ==============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await fetch(`${API_URL}/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        setEditingId(null);
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }

      setForm({
        name: "",
        birth_date: "",
        gender: "",
        phone: "",
      });

      fetchPatients();
    } catch (error) {
      console.error("Error saving patient:", error);
    }
  };

  // ==============================
  // DELETE
  // ==============================
  const handleDelete = async (id) => {
    if (window.confirm("Yakin mau hapus?")) {
      try {
        await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });
        fetchPatients();
      } catch (error) {
        console.error("Error deleting patient:", error);
      }
    }
  };

  // ==============================
  // EDIT MODE
  // ==============================
  const handleEdit = (patient) => {
    setEditingId(patient.id);
    setForm({
      name: patient.name,
      birth_date: patient.birth_date,
      gender: patient.gender,
      phone: patient.phone,
    });
  };

  return (
    <div style={{ padding: "20px", color: "#000" }}>
      <h2>Patients</h2>

      <input type="text" name="cariNIK" className="p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-half" placeholder="NIK"/>
      <input type="text" name="cariNama" className= "p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-half" placeholder="Nama"/>
      <button type="button" className="btn btn-info">Cari</button>
      <button type="button" className="btn btn-primary" onClick={() => setShowModal(true)}>Tambah Pasien</button>

      {/* FORM
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="birth_date"
          value={form.birth_date}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="gender"
          placeholder="Gender"
          value={form.gender}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <button type="submit" className="buttonPrimary">
          {editingId ? "Update Patient" : "Add Patient"}
        </button>
      </form> */}

        <div style={{padding:"20px"}}></div>
      {/* TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>No RM</th>
            <th>NIK</th>
            <th>Name</th>
            <th>Birth Date</th>
            <th>Gender</th>
            <th>Address</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.no_rm}</td>
              <td>{patient.nik}</td>
              <td>{patient.name}</td>
              <td>{patient.birth_date}</td>
              <td>{patient.gender}</td>
              <td>{patient.address}</td>
              <td>{patient.phone}</td>
              <td>
              <button 
                className="action-btn"
                onClick={() => handleEdit(patient)}
              >
                Edit
              </button>

              <button
                className="action-btn"
                onClick={() => handleDelete(patient.id)}
                style={{ marginLeft: "5px" }}
              >
                Delete
              </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showModal && (
  <div className="modal-overlay">
    <div className="modal large">
        <div className="modal-header">
            <h3>{editingId ? "Update Patient" : "Add Patient"}</h3>
            <button onClick={()=>setShowModal(false)} className="btn btn-plain">✕</button>
        </div>
        <div className="modal-body">
      <form
        onSubmit={(e) => {
          handleSubmit(e);
          setShowModal(false);
        }}
      >
        <label>NIK</label>
        <input
          type="text"
          name="nik"
          placeholder="Nomor Induk Kependudukan"
          value={form.nik}
          onChange={handleChange}
          required
          className="p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
        />

        <br/>
        <br/>

        <label>Name</label>
        <input
            style={{width: "100%"}}
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
        />

        <br/>
        <br/>

        <label>TTL</label>
        <input
        style={{width: "100%"}}
          type="date"
          name="birth_date"
          value={form.birth_date}
          onChange={handleChange}
          required
          className="p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
        />

        <br/>
        <br/>

        <label>Gender</label>
        <select
            style={{padding:"10px", width: "100%"}}
          value={form.gender}
          name="gender"
          onChange={handleChange}
          required
          className="p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
          >
            <option value="">-- Pilih Pasien --</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
          </select>

          <br/>
        <br/>

          <label>Address</label>
        <input
        style={{width: "100%"}}
          type="text"
          name="address"
          placeholder="address"
          value={form.address}
          onChange={handleChange}
          required
          className="p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
        />

        <br/>
        <br/>

        <label>Phone</label>
        <input
        style={{width: "100%"}}
          type="text"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
          className="p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full"
        />

        <div className="modal-actions">
          <button type="button" className="btn btn-danger" onClick={() => setShowModal(false)}>
            Cancel
          </button>
          <button type="submit" className="btn btn-success">Save</button>

        </div>
      </form>
      </div>
    </div>
  </div>
)}
    </div>
  );
}

export default Patients;