import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function InstructorLessons() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [lessons, setLessons] = useState([]);
  const [form, setForm] = useState({
    id: null,
    title: "",
    content: "",
    videoUrl: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLessons();
  }, [courseId]);

  const loadLessons = async () => {
    setLoading(true);
    const res = await api.get(`/lessons/course/${courseId}`);
    setLessons(res.data || []);
    setLoading(false);
  };

  const saveLesson = async () => {
    if (!form.title || !form.content || !form.videoUrl) return;

    const payload = {
      title: form.title,
      content: form.content,
      videoUrl: form.videoUrl,
      course: { id: courseId }
    };

    form.id
      ? await api.put(`/lessons/${form.id}`, payload)
      : await api.post("/lessons", payload);

    setForm({ id: null, title: "", content: "", videoUrl: "" });
    loadLessons();
  };

  const editLesson = (l) => setForm(l);

  const deleteLesson = async (id) => {
    if (!window.confirm("Delete this lesson?")) return;
    await api.delete(`/lessons/${id}`);
    loadLessons();
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading lessons...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">

      {/* HEADER */}
      <div className="mb-4">
        <h2 className="fw-bold">
          <i className="bi bi-easel-fill text-primary me-2"></i>
          Course Lesson Management
        </h2>
        <p className="text-muted mb-0">
          Create, edit and manage lessons for your course
        </p>
      </div>

      <div className="row g-4">

        {/* FORM */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-lg rounded-4">
            <div className="card-header bg-primary text-white fw-semibold rounded-top-4">
              {form.id ? "Edit Lesson" : "Add New Lesson"}
            </div>

            <div className="card-body p-4">
              <input
                className="form-control mb-3"
                placeholder="Lesson Title"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
              />

              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Lesson Content"
                value={form.content}
                onChange={e => setForm({ ...form, content: e.target.value })}
              />

              <input
                className="form-control mb-4"
                placeholder="Video URL"
                value={form.videoUrl}
                onChange={e => setForm({ ...form, videoUrl: e.target.value })}
              />

              <button
                className={`btn w-100 rounded-pill fw-semibold ${
                  form.id ? "btn-warning" : "btn-primary"
                }`}
                onClick={saveLesson}
              >
                <i className="bi bi-save me-1"></i>
                {form.id ? "Update Lesson" : "Create Lesson"}
              </button>

              {form.id && (
                <button
                  className="btn btn-outline-secondary w-100 mt-2 rounded-pill"
                  onClick={() =>
                    setForm({ id: null, title: "", content: "", videoUrl: "" })
                  }
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </div>
        </div>

        {/* LESSON LIST */}
        <div className="col-lg-8">
          {lessons.length === 0 ? (
            <div className="alert alert-info text-center rounded-4">
              No lessons added yet
            </div>
          ) : (
            lessons.map((l, index) => (
              <div
                key={l.id}
                className="card border-0 shadow-sm mb-3 rounded-4 lesson-card"
              >
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start">

                    <div>
                      <span className="badge bg-light text-dark mb-2">
                        Lesson {index + 1}
                      </span>
                      <h5 className="fw-bold mb-1">{l.title}</h5>
                      <p className="text-muted small mb-2">
                        {l.content}
                      </p>
                      <small className="text-muted">
                        <i className="bi bi-play-circle me-1"></i>
                        {l.videoUrl}
                      </small>
                    </div>

                    <div className="btn-group">
                      <button
                        className="btn btn-outline-warning btn-sm"
                        onClick={() => editLesson(l)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>

                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => deleteLesson(l.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>

                      <button
                        className="btn btn-outline-success btn-sm"
                        onClick={() =>
                          navigate(`/instructor/lessons/${l.id}/quiz`)
                        }
                      >
                        <i className="bi bi-ui-checks"></i>
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
