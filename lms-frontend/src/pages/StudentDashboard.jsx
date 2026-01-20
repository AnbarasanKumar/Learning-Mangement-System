import { useEffect, useState } from "react";
import api from "../api/api";

export default function StudentDashboard() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await api.get("/courses/approved");
      setCourses(res.data);
    } catch (err) {
      console.error("Load courses error:", err);
    }
  };

  const enroll = async (courseId) => {
    try {
      await api.post("/enrollments", {
        courseId: courseId  
      });

      alert("Enrolled successfully");

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Enrollment failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">🎓 Available Courses</h2>
        <span className="badge bg-primary px-3 py-2">{courses.length} Courses Found</span>
      </div>

      <div className="row">
        {courses.length === 0 ? (
          <div className="col-12 text-center py-5 shadow-sm bg-light rounded">
            <p className="text-muted mb-0">No approved courses are available right now.</p>
          </div>
        ) : (
          courses.map((c) => (
            <div key={c.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm border-0 hover-shadow transition">
                <div className="card-body">
                  <h5 className="card-title fw-bold">{c.title}</h5>
                  <p className="card-text text-muted small">
                    Learn from our top-rated instructors in this comprehensive course.
                  </p>
                  <div className="d-flex justify-content-between align-items-center mt-4">
                    <span className="text-success fw-bold">Free</span>
                    <button
                      className="btn btn-outline-success btn-sm px-4 rounded-pill"
                      onClick={() => enroll(c.id)}
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}