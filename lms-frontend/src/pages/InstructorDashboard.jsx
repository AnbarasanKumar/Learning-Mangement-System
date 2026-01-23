import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/courses/my");
      setCourses(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const createCourse = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return;

    await api.post("/courses", form);
    setForm({ title: "", description: "" });
    fetchCourses();
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">
          <i className="bi bi-mortarboard-fill me-2"></i>
          Instructor Dashboard Hub
        </h2>
      </div>

      <div className="row g-4">

        {/* CREATE COURSE */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white fw-semibold">
              <i className="bi bi-plus-circle me-2"></i>Create Course
            </div>

            <div className="card-body">
              <form onSubmit={createCourse}>
                <input
                  className="form-control mb-3"
                  placeholder="Course Title"
                  value={form.title}
                  onChange={e =>
                    setForm({ ...form, title: e.target.value })
                  }
                />

                <textarea
                  className="form-control mb-3"
                  placeholder="Course Description"
                  rows="4"
                  value={form.description}
                  onChange={e =>
                    setForm({ ...form, description: e.target.value })
                  }
                />

                <button className="btn btn-primary w-100">
                  <i className="bi bi-check-circle me-1"></i>
                  Create Course
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* COURSE LIST */}
        <div className="col-lg-8">

          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
              <p className="mt-2">Loading courses...</p>
            </div>
          )}

          {!loading && courses.length === 0 && (
            <div className="alert alert-info text-center">
              <i className="bi bi-info-circle me-2"></i>
              No courses created yet
            </div>
          )}

          {!loading && courses.map(course => (
            <div
              key={course.id}
              className="card mb-3 shadow-sm border-0 hover-shadow"
            >
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="fw-bold mb-1">{course.title}</h5>
                    <p className="text-muted small mb-2">
                      {course.description}
                    </p>
                  </div>
                  <span className="badge bg-success">Active</span>
                </div>

                <Link
                  to={`/instructor/courses/${course.id}/lessons`}
                  className="btn btn-outline-primary btn-sm mt-2"
                >
                  <i className="bi bi-journal-text me-1"></i>
                  Manage Lessons
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
