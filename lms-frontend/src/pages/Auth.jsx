import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ role: "STUDENT" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await api.post("/auth/login", form);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        
        if (res.data.role === "ADMIN") navigate("/admin");
        else if (res.data.role === "INSTRUCTOR") navigate("/instructor");
        else navigate("/student");

        window.location.reload();
      } else {
        await api.post("/auth/register", form);
        alert("Your student account is ready! Log in to access your personalized learning dashboard and start your first course.");
        setIsLogin(true);
      }
    } catch (err) {
      alert("Auth failed: " + (err.response?.data || "Check your details"));
    }
  };

  // ... (existing imports and submit logic remain same)

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light p-0">
      <div className="row g-0 shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: "700px", minHeight: "400px", width: "95%" }}>
        
        {/* LEFT SIDE: Branding */}
        <div className="col-md-5 bg-primary d-none d-md-flex align-items-center justify-content-center text-white p-4">
          <div className="text-center">
            <h2 className="fw-bold mb-3">{isLogin ? "Welcome Back!" : "Join Us!"}</h2>
            <p className="small mb-4 text-white-50">
              {isLogin 
                ? "Log in to access your courses and continue learning." 
                : "Create an account to join our learning community today."}
            </p>
            <button className="btn btn-outline-light rounded-pill px-4 btn-sm" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Create Account" : "Sign In"}
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Compact Form */}
        <div className="col-md-7 d-flex align-items-center justify-content-center bg-white p-4">
          <div className="w-100" style={{ maxWidth: "320px" }}>
            <div className="text-center mb-4">
              <h3 className="fw-bold text-dark mb-1">{isLogin ? "Sign In" : "Register"}</h3>
              <div className="text-muted small">Access your dashboard</div>
            </div>
            
            <form onSubmit={submit}>
              {!isLogin && (
                <>
                  <div className="mb-2 text-start">
                    <label className="form-label small fw-semibold mb-1">Full Name</label>
                    <input className="form-control form-control-sm border-0 bg-light" placeholder="John Doe" 
                      onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="mb-2 text-start">
                    <label className="form-label small fw-semibold mb-1">Role</label>
                    <select className="form-select form-select-sm border-0 bg-light" 
                      onChange={(e) => setForm({ ...form, role: e.target.value })} value={form.role}>
                      <option value="STUDENT">Student</option>
                    </select>
                  </div>
                </>
              )}

              <div className="mb-2 text-start">
                <label className="form-label small fw-semibold mb-1">Email</label>
                <input type="email" className="form-control form-control-sm border-0 bg-light" placeholder="email@example.com" 
                  onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>

              <div className="mb-3 text-start">
                <label className="form-label small fw-semibold mb-1">Password</label>
                <input type="password" className="form-control form-control-sm border-0 bg-light" placeholder="••••••••" 
                  onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              </div>

              {/* CENTERED SUBMIT BUTTON */}
              <div className="d-flex justify-content-center">
                <button className="btn btn-primary w-100 py-2 fw-bold rounded shadow-sm">
                  {isLogin ? "LOGIN" : "SIGN UP"}
                </button>
              </div>
            </form>

            {/* CENTERED TOGGLE LINK (Visible on all screens) */}
            <div className="d-flex justify-content-center mt-3">
               <button className="btn btn-link btn-sm text-decoration-none text-muted" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Need an account?" : "Already have an account?"}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}