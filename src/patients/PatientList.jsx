import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";

export default function PatientList() {
  const { auth } = useAuth();
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [res, setRes] = useState({ items: [], total: 0, pages: 1 });

  useEffect(() => {
    api(`/api/patients?q=${encodeURIComponent(q)}&page=${page}&limit=10`, { token: auth.token })
      .then(setRes)
      .catch(console.error);
  }, [q, page]);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input placeholder="Search name or phone..." value={q} onChange={e => setQ(e.target.value)} />
        <Link to="/patients/new"><button>+ Add</button></Link>
      </div>

      <ul>
        {res.items.map(p => (
          <li key={p._id}>
            <Link to={`/patients/${p._id}`}>{p.lastName}, {p.firstName}</Link> — {p.phone || "-"}
          </li>
        ))}
      </ul>

      <div style={{ display: "flex", gap: 8 }}>
        <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span>Page {page} / {res.pages}</span>
        <button disabled={page >= res.pages} onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
}
