import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([loadCourses(), loadEnrollments()]).finally(() =>
      setLoading(false)
    );
  }, []);

  const loadCourses = async () => {
    const res = await api.get("/courses/approved");
    setCourses(res.data || []);
  };

  const loadEnrollments = async () => {
    const res = await api.get("/enrollments/student");
    setEnrollments(res.data || []);
  };

  const enroll = async (courseId) => {
    try {
      await api.post("/enrollments", { courseId });
      loadEnrollments();
    } catch {
      alert("Enrollment failed");
    }
  };

  const isEnrolled = (courseId) =>
    enrollments.some(e => e.course.id === courseId);

  return (
    <div className="container py-5">

      {/* HEADER */}
      <div className="mb-5">
        <h2 className="fw-bold mb-1">
          <i className="bi bi-book-half text-primary me-2"></i>
          Student Dashboard
        </h2>
        <p className="text-muted">
          Explore courses and continue your learning journey
        </p>
      </div>

      {/* AVAILABLE COURSES */}
      <div className="d-flex align-items-center mb-3">
        <h4 className="fw-bold me-2">
          <i className="bi bi-mortarboard-fill me-1"></i>
          Available Courses
        </h4>
        <span className="badge bg-primary">{courses.length}</span>
      </div>

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary"></div>
          <p className="mt-2">Loading courses...</p>
        </div>
      )}

      {!loading && courses.length === 0 && (
        <div className="alert alert-info text-center">
          No approved courses available
        </div>
      )}

      <div className="row g-4">
        {!loading && courses.map(c => (
          <div key={c.id} className="col-md-4">
            <div className="card h-100 border-0 shadow-sm course-card">
              <div className="card-body d-flex flex-column p-4">
                <div className="mb-2 text-primary">
                  <i className="bi bi-journal-text fs-3"></i>
                </div>

                <h5 className="fw-bold">{c.title}</h5>
                <p className="text-muted small flex-grow-1">
                  Learn from expert instructors at your own pace.
                </p>

                <button
                  className={`btn btn-sm rounded-pill fw-semibold mt-3 ${
                    isEnrolled(c.id)
                      ? "btn-outline-secondary"
                      : "btn-success"
                  }`}
                  disabled={isEnrolled(c.id)}
                  onClick={() => enroll(c.id)}
                >
                  {isEnrolled(c.id) ? "Enrolled" : "Enroll Now"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-5" />

      {/* MY COURSES */}
      <div className="d-flex align-items-center mb-3">
        <h4 className="fw-bold me-2">
          <i className="bi bi-play-circle-fill me-1"></i>
          My Enrolled Courses
        </h4>
        <span className="badge bg-success">{enrollments.length}</span>
      </div>

      {enrollments.length === 0 ? (
        <div className="alert alert-warning text-center">
          You haven’t enrolled in any courses yet.
        </div>
      ) : (
        <div className="row g-4">
          {enrollments.map(e => (
            <div key={e.id} className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body d-flex flex-column p-4">
                  <h5 className="fw-bold">{e.course.title}</h5>
                  <p className="text-muted small flex-grow-1">
                    Continue learning and track your progress.
                  </p>

                  <Link
                    to={`/courses/${e.course.id}/lessons`}
                    className="btn btn-primary btn-sm rounded-pill fw-semibold"
                  >
                    Go to Lessons
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
