import { useState } from "react";
import { api } from "../api";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function PatientForm() {
  const { auth } = useAuth();
  const nav = useNavigate();
  const [f, setF] = useState({ firstName: "", lastName: "", phone: "", email: "", dob: "", notes: "" });
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api("/api/patients", { method: "POST", body: f, token: auth.token });
      nav("/patients");
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h3>Add Patient</h3>
      <input placeholder="First name" value={f.firstName} onChange={e => setF({ ...f, firstName: e.target.value })} />
      <input placeholder="Last name" value={f.lastName} onChange={e => setF({ ...f, lastName: e.target.value })} />
      <input placeholder="Phone" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
      <input placeholder="Email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
      <input type="date" value={f.dob} onChange={e => setF({ ...f, dob: e.target.value })} />
      <textarea placeholder="Notes" value={f.notes} onChange={e => setF({ ...f, notes: e.target.value })} />
      <button>Save</button>
      {err && <p style={{ color: "crimson" }}>{err}</p>}
    </form>
  );
}
