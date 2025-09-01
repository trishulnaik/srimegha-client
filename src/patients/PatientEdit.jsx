import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../auth/AuthContext";

export default function PatientEdit() {
  const { id } = useParams();
  const { auth } = useAuth();
  const [f, setF] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api(`/api/patients/${id}`, { token: auth.token })
      .then(setF)
      .catch(console.error);
  }, [id]);

  if (!f) return <p>Loading...</p>;

  async function save(e) {
    e.preventDefault();
    await api(`/api/patients/${id}`, { method: "PUT", body: f, token: auth.token });
    setMsg("Saved!");
    setTimeout(() => setMsg(""), 1500);
  }

  return (
    <form onSubmit={save}>
      <h3>Edit Patient</h3>
      <input value={f.firstName} onChange={e => setF({ ...f, firstName: e.target.value })} />
      <input value={f.lastName} onChange={e => setF({ ...f, lastName: e.target.value })} />
      <input value={f.phone || ""} onChange={e => setF({ ...f, phone: e.target.value })} />
      <input value={f.email || ""} onChange={e => setF({ ...f, email: e.target.value })} />
      <input type="date" value={f.dob ? f.dob.slice(0, 10) : ""} onChange={e => setF({ ...f, dob: e.target.value })} />
      <textarea value={f.notes || ""} onChange={e => setF({ ...f, notes: e.target.value })} />
      <button>Save</button>
      {msg && <span>{msg}</span>}
    </form>
  );
}
