import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function InstructorDashboard() {

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: ""
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await api.get("/courses/my");
      setCourses(res.data);
    } catch (err) {
      console.error("Load courses error:", err.response?.data || err.message);
    }
  };

  const create = async () => {
    try {
      if (!form.title || !form.description) {
        alert("Please fill all fields");
        return;
      }

      await api.post("/courses", form);

      alert("Course created successfully");
      setForm({ title: "", description: "" });
      loadCourses();

    } catch (err) {
      console.error("Create error:", err.response?.data || err.message);
      alert("Create failed (check console)");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row">
        {/* LEFT COLUMN: CREATE COURSE FORM */}
        <div className="col-md-4">
          <div className="card shadow-sm border-0 sticky-top" style={{ top: '20px' }}>
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Create New Course</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label small fw-bold">Course Title</label>
                <input
                  className="form-control"
                  placeholder="e.g. Java Full Stack"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-bold">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Describe your course..."
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <button className="btn btn-primary w-100" onClick={create}>
                Add Course
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: COURSE LIST & LINKS */}
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">Instructor Dashboard</h2>
            <Link to="/instructor/enrollments" className="btn btn-outline-success">
              View Student Enrollments
            </Link>
          </div>

          <h5 className="text-muted mb-3">Your Courses</h5>
          <div className="list-group shadow-sm">
            {courses.length === 0 ? (
              <div className="list-group-item text-center py-4 text-muted">
                No courses created yet.
              </div>
            ) : (
              courses.map(c => (
                <div key={c.id} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="mb-1 fw-bold">{c.title}</h6>
                    <small className="text-muted">{c.description?.substring(0, 60)}...</small>
                  </div>
                  <span className={`badge rounded-pill ${c.approved ? 'bg-success' : 'bg-warning text-dark'}`}>
                    {c.approved ? "Approved" : "Pending Approval"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}