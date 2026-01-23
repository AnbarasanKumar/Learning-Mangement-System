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
    try {
      const res = await api.get(`/lessons/course/${courseId}`);
      setLessons(res.data);
    } catch (err) {
      console.error(err);
      alert("Unable to load lessons ");
    } finally {
      setLoading(false);
    }
  };

  const saveLesson = async () => {
    if (!form.title.trim() || !form.content.trim() || !form.videoUrl.trim()) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (form.id) {
        await api.put(`/lessons/${form.id}`, {
          title: form.title,
          content: form.content,
          videoUrl: form.videoUrl,
          course: { id: courseId }
        });
        alert("Lesson updated successfully ");
      } else {
        await api.post("/lessons", {
          title: form.title,
          content: form.content,
          videoUrl: form.videoUrl,
          course: { id: courseId }
        });
        alert("Lesson created successfully ");
      }

      setForm({ id: null, title: "", content: "", videoUrl: "" });
      loadLessons();

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to save lesson ");
    }
  };

  const editLesson = (lesson) => {
    setForm({
      id: lesson.id,
      title: lesson.title,
      content: lesson.content,
      videoUrl: lesson.videoUrl
    });
  };

  const deleteLesson = async (id) => {
    if (!window.confirm("Delete this lesson?")) return;

    try {
      await api.delete(`/lessons/${id}`);
      alert("Lesson deleted successfully ");
      loadLessons();
    } catch (err) {
      console.error(err);
      alert("Delete failed ");
    }
  };

  if (loading) return <p className="text-center mt-5">Loading lessons...</p>;

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">📘 Manage Lessons</h3>

      <input
        className="form-control mb-2"
        placeholder="Lesson Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />

      <textarea
        className="form-control mb-2"
        placeholder="Lesson Content"
        value={form.content}
        onChange={e => setForm({ ...form, content: e.target.value })}
      />

      <input
        className="form-control mb-2"
        placeholder="Video URL (https://...)"
        value={form.videoUrl}
        onChange={e => setForm({ ...form, videoUrl: e.target.value })}
      />

      <button className="btn btn-primary mb-3" onClick={saveLesson}>
        {form.id ? "Update Lesson" : "Add Lesson"}
      </button>

      <hr />

      {lessons.length === 0 ? (
        <p className="text-muted">No lessons found for this course.</p>
      ) : (
        lessons.map(l => (
          <div key={l.id} className="card mb-2 shadow-sm">
            <div className="card-body">
              <h5 className="fw-bold">{l.title}</h5>
              <p className="text-muted">{l.content}</p>
              <p className="text-muted small">Video: {l.videoUrl}</p>

              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => editLesson(l)}
              >
                Edit
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteLesson(l.id)}
              >
                Delete
              </button>


              <button
                className="btn btn-success btn-sm ms-2"
                onClick={() => navigate(`/instructor/lessons/${l.id}/quiz`)}
              >
                Create Quiz
              </button>

            </div>
          </div>
        ))
      )}
    </div>
  );
}
