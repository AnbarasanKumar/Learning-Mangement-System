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
        alert(
          "Your student account is ready! Log in to access your dashboard."
        );
        setIsLogin(true);
      }
    } catch (err) {
      alert("Auth failed: " + (err.response?.data || "Check your details"));
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card shadow-lg border-0 rounded-4 w-100"
        style={{ maxWidth: "600px" }}
      >
        <div className="row g-0">

          {/* LEFT BRAND PANEL */}
          <div className="col-md-5 bg-primary text-white d-none d-md-flex align-items-center justify-content-center p-3">
            <div className="text-center">
              <h4 className="fw-bold mb-2">
                {isLogin ? "Welcome Back!" : "Join Us"}
              </h4>
              <p className="small text-white-50 mb-3">
                {isLogin
                  ? "Continue your learning journey"
                  : "Start learning with us today"}
              </p>
              <button
                className="btn btn-outline-light btn-sm rounded-pill px-3"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "Create Account" : "Sign In"}
              </button>
            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="col-md-7 bg-white p-3 p-md-4">
            <div className="text-center mb-3">
              <h4 className="fw-bold mb-1">
                {isLogin ? "Sign In" : "Register"}
              </h4>
              <small className="text-muted">
                Access your dashboard
              </small>
            </div>

            <form onSubmit={submit}>

              {!isLogin && (
                <>
                  <div className="mb-2">
                    <label className="form-label small fw-semibold">
                      Full Name
                    </label>
                    <input
                      className="form-control form-control-sm bg-light border-0"
                      placeholder="John Doe"
                      required
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="mb-2">
                    <label className="form-label small fw-semibold">
                      Role
                    </label>
                    <select
                      className="form-select form-select-sm bg-light border-0"
                      value={form.role}
                      onChange={(e) =>
                        setForm({ ...form, role: e.target.value })
                      }
                    >
                      <option value="STUDENT">Student</option>
                    </select>
                  </div>
                </>
              )}

              <div className="mb-2">
                <label className="form-label small fw-semibold">
                  Email
                </label>
                <input
                  type="email"
                  className="form-control form-control-sm bg-light border-0"
                  placeholder="email@example.com"
                  required
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control form-control-sm bg-light border-0"
                  placeholder="••••••••"
                  required
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </div>

              <button className="btn btn-primary w-100 py-2 fw-semibold rounded shadow-sm">
                {isLogin ? "LOGIN" : "SIGN UP"}
              </button>
            </form>

            {/* TOGGLE LINK (MOBILE + DESKTOP) */}
            <div className="text-center mt-3">
              <button
                className="btn btn-link btn-sm text-decoration-none"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin
                  ? "Need an account?"
                  : "Already have an account?"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
