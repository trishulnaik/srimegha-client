import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AuthProvider, { useAuth } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./auth/Login";
import PatientList from "./patients/PatientList";
import PatientForm from "./patients/PatientForm";
import PatientEdit from "./patients/PatientEdit";

function Layout() {
  const { auth, logout } = useAuth();
  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <header style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
        <Link to="/patients"><h2>Clinic</h2></Link>
        {auth && (
          <div>
            Hi, {auth.doctor.name} <button onClick={logout}>Logout</button>
          </div>
        )}
      </header>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/patients" element={<ProtectedRoute><PatientList /></ProtectedRoute>} />
        <Route path="/patients/new" element={<ProtectedRoute><PatientForm /></ProtectedRoute>} />
        <Route path="/patients/:id" element={<ProtectedRoute><PatientEdit /></ProtectedRoute>} />
        <Route path="*" element={<Login />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </AuthProvider>
  );
}
