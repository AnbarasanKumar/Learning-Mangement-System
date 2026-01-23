import { useEffect, useState } from "react";
import api from "../api/api";

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/courses");
      setCourses(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  const approve = async (id) => {
    try {
      await api.put(`/courses/approve/${id}`);
      setCourses(courses.map(c =>
        c.id === id ? { ...c, approved: true } : c
      ));
    } catch {
      alert("Error approving course");
    }
  };

  const filteredCourses = courses.filter(c =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-5">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            <i className="bi bi-shield-lock-fill text-primary me-2"></i>
            Admin Control Panel
          </h2>
          <p className="text-muted mb-0">
            Review and approve instructor course submissions
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 stat-card">
            <div className="card-body d-flex align-items-center">
              <i className="bi bi-collection-play fs-2 text-primary me-3"></i>
              <div>
                <div className="text-muted small">Total Courses</div>
                <div className="fw-bold fs-5">{courses.length}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 stat-card">
            <div className="card-body d-flex align-items-center">
              <i className="bi bi-hourglass-split fs-2 text-warning me-3"></i>
              <div>
                <div className="text-muted small">Pending Approval</div>
                <div className="fw-bold fs-5">
                  {courses.filter(c => !c.approved).length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search courses by title..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-0">

          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
              <p className="mt-2">Loading courses...</p>
            </div>
          )}

          {!loading && filteredCourses.length === 0 && (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-inbox fs-1"></i>
              <p className="mt-2">No courses found</p>
            </div>
          )}

          {!loading && (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="ps-4">Course</th>
                    <th>Instructor</th>
                    <th>Status</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map(c => (
                    <tr key={c.id}>
                      <td className="ps-4">
                        <div className="fw-semibold">{c.title}</div>
                        <small className="text-muted">ID #{c.id}</small>
                      </td>

                      <td>
                        <div className="d-flex align-items-center">
                          <div
                            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                            style={{ width: 32, height: 32 }}
                          >
                            {c.instructor?.name?.charAt(0) || "?"}
                          </div>
                          {c.instructor?.name || "Unknown"}
                        </div>
                      </td>

                      <td>
                        {c.approved ? (
                          <span className="badge bg-success-subtle text-success border border-success">
                            <i className="bi bi-check-circle me-1"></i>
                            Live
                          </span>
                        ) : (
                          <span className="badge bg-warning-subtle text-warning border border-warning">
                            <i className="bi bi-clock-history me-1"></i>
                            Pending
                          </span>
                        )}
                      </td>

                      <td className="text-center">
                        {!c.approved ? (
                          <button
                            className="btn btn-success btn-sm rounded-pill px-4"
                            onClick={() => approve(c.id)}
                          >
                            Approve
                          </button>
                        ) : (
                          <button
                            className="btn btn-outline-secondary btn-sm rounded-pill px-4"
                            disabled
                          >
                            Approved
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
