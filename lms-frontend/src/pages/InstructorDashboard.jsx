import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function InstructorDashboard() {

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [reload, setReload] = useState(false);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD COURSES ================= */
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/courses/my");
      setCourses(res.data || []);
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  /* ================= CREATE COURSE ================= */
  const createCourse = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.post("/courses", form);
      setForm({ title: "", description: "" });
      fetchCourses();
    } catch (err) {
      alert("Failed to create course");
    }
  };

  /* ================= SELECT COURSE (SAFE) ================= */
  const toggleMCQ = (courseId) => {
    if (!courseId) return; // 🔥 HARD STOP
    setSelectedCourseId(prev => (prev === courseId ? null : courseId));
  };

  return (
    <div className="container py-5">

      <h1 className="fw-bold text-primary mb-4">Instructor Dashboard</h1>

      <div className="row">

        {/* ================= CREATE COURSE ================= */}
        <div className="col-md-4">
          <form onSubmit={createCourse} className="card p-3 shadow-sm">
            <h5 className="mb-3">Create Course</h5>

            <input
              className="form-control mb-2"
              placeholder="Title"
              value={form.title}
              onChange={e =>
                setForm({ ...form, title: e.target.value })
              }
              required
            />

            <textarea
              className="form-control mb-3"
              placeholder="Description"
              value={form.description}
              onChange={e =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />

            <button className="btn btn-primary w-100">
              Create
            </button>
          </form>
        </div>

        {/* ================= COURSE LIST ================= */}
        <div className="col-md-8">

          {loading && <p>Loading courses...</p>}

          {!loading && courses.length === 0 && (
            <div className="alert alert-info">
              No courses created yet
            </div>
          )}

          {!loading && courses.map(course => (
            <div key={course.id} className="card mb-3 shadow-sm">
              <div className="card-body">

                <h5>{course.title}</h5>
                <p className="text-muted">{course.description}</p>

                <div className="d-flex gap-2 mb-3">
                  <Link
                    to={`/instructor/courses/${course.id}/lessons`}
                    className="btn btn-sm btn-primary"
                  >
                    Lessons
                  </Link>
                </div>


              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
