import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import AddMCQQuestion from "../components/AddMCQQuestion";
import MCQQuestionList from "../components/MCQQuestionList";

export default function InstructorDashboard() {

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [reload, setReload] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await api.get("/courses/my");
      setCourses(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const createCourse = async (e) => {
    e.preventDefault();

    if (!form.title || !form.description) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.post("/courses", form);
      alert("Course created successfully!");
      setForm({ title: "", description: "" });
      fetchCourses();
    } catch {
      alert("Failed to create course");
    }
  };

  return (
    <div className="container py-5">

      {/* ===== HEADER ===== */}
      <div className="d-flex justify-content-between align-items-center mb-5 border-bottom pb-3">
        <div>
          <h1 className="fw-bold text-primary">Instructor Dashboard</h1>
          <p className="text-muted mb-0">
            Create courses, manage lessons & MCQ assessments
          </p>
        </div>

        <Link
          to="/instructor/enrollments"
          className="btn btn-outline-primary rounded-pill px-4"
        >
          👥 Student Enrollments
        </Link>
      </div>

      <div className="row g-4">

        {/* ===== CREATE COURSE ===== */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 sticky-top" style={{ top: "90px" }}>
            <div className="card-body p-4">

              <h5 className="fw-bold mb-4">➕ Create New Course</h5>

              <form onSubmit={createCourse}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Course Title</label>
                  <input
                    className="form-control bg-light border-0 rounded-3"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold">Description</label>
                  <textarea
                    rows="4"
                    className="form-control bg-light border-0 rounded-3"
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                  />
                </div>

                <button className="btn btn-primary w-100 fw-bold rounded-pill">
                  Publish Course 🚀
                </button>
              </form>

            </div>
          </div>
        </div>

        {/* ===== COURSE LIST ===== */}
        <div className="col-lg-8">

          <h5 className="fw-bold mb-3">📚 Your Courses</h5>

          {courses.length === 0 ? (
            <div className="alert alert-info">No courses created yet</div>
          ) : (
            courses.map(course => (
              <div key={course.id} className="card mb-4 shadow-sm border-0 rounded-4">
                <div className="card-body p-4">

                  {/* COURSE HEADER */}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h5 className="fw-bold mb-1">{course.title}</h5>
                      <p className="text-muted small mb-0">{course.description}</p>
                    </div>

                    <div className="d-flex gap-2">
                      <Link
                        to={`/instructor/courses/${course.id}/lessons`}
                        className="btn btn-primary btn-sm rounded-pill px-3"
                      >
                        Lessons
                      </Link>

                      <button
                        className="btn btn-outline-primary btn-sm rounded-pill px-3"
                        onClick={() =>
                          setSelectedCourseId(
                            selectedCourseId === course.id ? null : course.id
                          )
                        }
                      >
                        {selectedCourseId === course.id ? "Hide MCQs" : "Manage MCQs"}
                      </button>
                    </div>
                  </div>

                  {/* MCQ MANAGEMENT */}
                  {selectedCourseId === course.id && (
                    <>
                      <AddMCQQuestion
                        courseId={course.id}
                        onSuccess={() => setReload(!reload)}
                      />

                      <MCQQuestionList
                        courseId={course.id}
                        reload={reload}
                      />
                    </>
                  )}

                </div>
              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
}
