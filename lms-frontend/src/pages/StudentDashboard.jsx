import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function StudentDashboard() {

  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    loadCourses();
    loadEnrollments();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await api.get("/courses/approved");
      setCourses(res.data);
    } catch (err) {
      console.error("Load courses error:", err);
    }
  };

  const loadEnrollments = async () => {
    try {
      const res = await api.get("/enrollments/student");
      setEnrollments(res.data);
    } catch (err) {
      console.error("Load enrollments error:", err);
    }
  };

  const enroll = async (courseId) => {
    try {
      await api.post("/enrollments", { courseId });
      alert("🎉 Enrolled successfully!");
      loadEnrollments();
    } catch (err) {
      alert("Enrollment failed ❌");
    }
  };

  return (
    <div className="container py-5">

      {/* ================= AVAILABLE COURSES ================= */}
      <div className="d-flex align-items-center mb-3">
        <h3 className="fw-bold me-2">🎓 Available Courses</h3>
        <span className="badge bg-primary">{courses.length}</span>
      </div>

      <div className="row g-4">
        {courses.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-info text-center">
              No approved courses available
            </div>
          </div>
        ) : (
          courses.map(c => (
            <div key={c.id} className="col-md-4">
              <div className="card h-100 shadow-sm border-0 rounded-4 course-card">
                <div className="card-body d-flex flex-column p-4">
                  <h5 className="fw-bold mb-2">{c.title}</h5>
                  <p className="text-muted small flex-grow-1">
                    Learn from top instructors at your own pace.
                  </p>

                  <button
                    className="btn btn-success btn-sm rounded-pill fw-semibold mt-3"
                    onClick={() => enroll(c.id)}
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <hr className="my-5" />

      {/* ================= MY ENROLLED COURSES ================= */}
      <div className="d-flex align-items-center mb-3">
        <h3 className="fw-bold me-2">📘 My Enrolled Courses</h3>
        <span className="badge bg-success">{enrollments.length}</span>
      </div>

      {enrollments.length === 0 ? (
        <div className="alert alert-warning text-center">
          You have not enrolled in any course yet.
        </div>
      ) : (
        <div className="row g-4 mb-4">
          {enrollments.map(e => (
            <div key={e.id} className="col-md-4">
              <div className="card h-100 shadow-sm border-0 rounded-4">
                <div className="card-body d-flex flex-column p-4">
                  <h5 className="fw-bold mb-2">{e.course.title}</h5>
                  <p className="text-muted small flex-grow-1">
                    Continue learning and track your progress.
                  </p>

                  <div className="d-flex gap-2 mt-3">
                    <Link
                      to={`/courses/${e.course.id}/lessons`}
                      className="btn btn-primary btn-sm rounded-pill w-100"
                    >
                      Lessons
                    </Link>

                    <Link
                      to={`/courses/${e.course.id}/assignments`}
                      className="btn btn-outline-secondary btn-sm rounded-pill w-100"
                    >
                      Assignments
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
