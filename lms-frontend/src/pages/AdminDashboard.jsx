import { useEffect, useState } from "react";
import api from "../api/api";

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    const res = await api.get("/courses");
    setCourses(res.data);
  };

  const approve = async (id) => {
    try {
      await api.put(`/courses/approve/${id}`);
      // Smooth Update: Update state locally instead of reloading the whole page
      setCourses(courses.map(c => c.id === id ? { ...c, approved: true } : c));
    } catch (err) {
      alert("Error approving course");
    }
  };

  // Filter logic for the search bar
  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-5">
      {/* Header & Stats Section */}
      <div className="row mb-4 align-items-center">
        <div className="col-md-6">
          <h2 className="fw-bold text-dark mb-0">🛡️ Admin Control Panel</h2>
          <p className="text-muted">Review and approve new course submissions</p>
        </div>
        <div className="col-md-6 text-md-end">
          <div className="btn-group shadow-sm">
            <button className="btn btn-outline-primary border-2 active">All: {courses.length}</button>
            <button className="btn btn-outline-warning border-2">Pending: {courses.filter(c => !c.approved).length}</button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="input-group mb-4 shadow-sm">
        <span className="input-group-text bg-white border-end-0">🔍</span>
        <input 
          type="text" 
          className="form-control border-start-0 ps-0" 
          placeholder="Search courses by title..." 
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Data Table */}
      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-4">Course Info</th>
                  <th>Instructor</th>
                  <th>Current Status</th>
                  <th className="text-center">Manage</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.map(c => (
                  <tr key={c.id}>
                    <td className="ps-4">
                      <div className="fw-bold text-primary">{c.title}</div>
                      <small className="text-muted">ID: #{c.id}</small>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="rounded-circle bg-info text-white d-flex align-items-center justify-content-center me-2" style={{width: '30px', height: '30px', fontSize: '12px'}}>
                          {c.instructor?.name?.charAt(0) || "?"}
                        </div>
                        {c.instructor?.name || "Unknown"}
                      </div>
                    </td>
                    <td>
                      <span className={`badge rounded-pill px-3 ${c.approved ? 'bg-success-subtle text-success border border-success' : 'bg-warning-subtle text-warning-emphasis border border-warning'}`}>
                        {c.approved ? "Live" : "Awaiting Review"}
                      </span>
                    </td>
                    <td className="text-center">
                      {!c.approved ? (
                        <button 
                          className="btn btn-success btn-sm px-4 rounded-pill shadow-sm"
                          onClick={() => approve(c.id)}>
                          Approve Now
                        </button>
                      ) : (
                        <button className="btn btn-outline-secondary btn-sm px-4 rounded-pill" disabled>
                          Approved
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}