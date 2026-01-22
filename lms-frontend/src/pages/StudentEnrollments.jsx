import { useEffect, useState } from "react";
import api from "../api/api";

export default function InstructorEnrollments() {

  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = async () => {
    const res = await api.get("/enrollments/instructor");
    setEnrollments(res.data);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm border-0">
        <div className="card-header bg-dark text-white py-3">
          <h5 className="mb-0 fw-bold">📈 Student Enrollment Insights</h5>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="px-4">Course</th>
                  <th>Student Details</th>
                  <th style={{ width: "30%" }}>Learning Progress</th>
                  <th className="text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-5 text-muted">
                      No students have enrolled in your courses yet.
                    </td>
                  </tr>
                ) : (
                  enrollments.map((e) => (
                    <tr key={e.id}>
                      <td className="px-4 fw-semibold text-primary">
                        {e.course.title}
                      </td>
                      <td>
                        <div className="fw-bold">{e.student.name}</div>
                        <div className="text-muted small">{e.student.email}</div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="progress w-100 me-3" style={{ height: "8px" }}>
                            <div
                              className={`progress-bar rounded ${e.progress === 100 ? 'bg-success' : 'bg-info'}`}
                              role="progressbar"
                              style={{ width: `${e.progress}%` }}
                            ></div>
                          </div>
                          <span className="small fw-bold">{e.progress}%</span>
                        </div>
                      </td>
                      <td className="text-center">
                        {e.progress === 100 ? (
                          <span className="badge bg-success-subtle text-success border border-success">Completed</span>
                        ) : (
                          <span className="badge bg-light text-dark border">In Progress</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}