import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [courseRes, enrollRes] = await Promise.all([
        api.get("/courses/my"),
        api.get("/enrollments/instructor"),
      ]);
      setCourses(courseRes.data || []);
      setEnrollments(enrollRes.data || []);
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
    fetchAll();
  };

  const getEnrollmentsByCourse = (courseId) =>
    enrollments.filter((e) => e.course.id === courseId);

  return (
    <div className="container py-4">

      {/* HEADER */}
      <div className="mb-4">
        <h3 className="fw-bold text-primary mb-0">
          🎓 Instructor Dashboard Hub
        </h3>
        <small className="text-muted">
          Manage courses & track student progress
        </small>
      </div>

      <div className="row g-4">

        {/* CREATE COURSE */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h6 className="fw-bold mb-3 text-primary">
                ➕ Create New Course
              </h6>

              <form onSubmit={createCourse}>
                <input
                  className="form-control form-control-sm mb-3"
                  placeholder="Course Title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />

                <textarea
                  className="form-control form-control-sm mb-3"
                  placeholder="Course Description"
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />

                <button className="btn btn-primary btn-sm w-100">
                  Create Course
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* COURSES LIST */}
        <div className="col-lg-8">

          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
              <p className="mt-2 small text-muted">
                Loading dashboard...
              </p>
            </div>
          )}

          {!loading && courses.length === 0 && (
            <div className="alert alert-info small text-center">
              No courses created yet
            </div>
          )}

          {!loading &&
            courses.map((course) => {
              const courseEnrollments = getEnrollmentsByCourse(course.id);

              return (
                <div
                  key={course.id}
                  className="card mb-3 border-0 shadow-sm rounded-4"
                >
                  <div className="card-body p-4">

                    {/* COURSE HEADER */}
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h6 className="fw-bold mb-1">
                          {course.title}
                        </h6>
                        <p className="small text-muted mb-0">
                          {course.description}
                        </p>
                      </div>

                      <Link
                        to={`/instructor/courses/${course.id}/lessons`}
                        className="btn btn-outline-primary btn-sm rounded-pill"
                      >
                        Manage
                      </Link>
                    </div>

                    <hr className="my-3" />

                    {/* ENROLLMENTS */}
                    <h6 className="small fw-semibold mb-2">
                      👩‍🎓 Students ({courseEnrollments.length})
                    </h6>

                    {courseEnrollments.length === 0 ? (
                      <p className="text-muted small">
                        No students enrolled yet
                      </p>
                    ) : (
                      <div className="table-responsive">
                        <table className="table table-sm align-middle mb-0">
                          <thead className="table-light small">
                            <tr>
                              <th>Student</th>
                              <th>Email</th>
                              <th>Progress</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody className="small">
                            {courseEnrollments.map((e) => (
                              <tr key={e.id}>
                                <td className="fw-semibold">
                                  {e.student.name}
                                </td>
                                <td className="text-muted">
                                  {e.student.email}
                                </td>
                                <td style={{ width: "30%" }}>
                                  <div
                                    className="progress"
                                    style={{ height: "6px" }}
                                  >
                                    <div
                                      className={`progress-bar ${
                                        e.progress === 100
                                          ? "bg-success"
                                          : "bg-info"
                                      }`}
                                      style={{
                                        width: `${e.progress}%`,
                                      }}
                                    />
                                  </div>
                                </td>
                                <td>
                                  <span
                                    className={`badge rounded-pill ${
                                      e.progress === 100
                                        ? "bg-success-subtle text-success"
                                        : "bg-warning-subtle text-warning"
                                    }`}
                                  >
                                    {e.progress === 100
                                      ? "Completed"
                                      : "In Progress"}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
