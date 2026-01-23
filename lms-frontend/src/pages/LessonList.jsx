import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

export default function LessonList() {
  const { courseId } = useParams();
  const [lessons, setLessons] = useState([]);
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [courseId]);

  const loadData = async () => {
    try {
      const lessonRes = await api.get(`/lessons/course/${courseId}`);
      const progressRes = await api.get(`/lessons/progress/${courseId}`);
      setLessons(lessonRes.data || []);
      setProgress(progressRes.data || []);
    } catch {
      alert("Unable to load lessons");
    } finally {
      setLoading(false);
    }
  };

  const isCompleted = (lessonId) =>
    progress.some(p => p.lesson.id === lessonId && p.completed);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary"></div>
        <p className="mt-2">Loading lessons...</p>
      </div>
    );
  }

  return (
    <div className="container py-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">
          <i className="bi bi-journal-bookmark-fill text-primary me-2"></i>
          Course Lessons
        </h3>
        <span className="badge bg-secondary">
          {lessons.length} Lessons
        </span>
      </div>

      {lessons.length === 0 ? (
        <div className="alert alert-info text-center">
          No lessons available for this course.
        </div>
      ) : (
        lessons.map((l, index) => (
          <div
            key={l.id}
            className="card mb-3 border-0 shadow-sm lesson-card"
          >
            <div className="card-body d-flex flex-column flex-md-row justify-content-between align-items-md-center">

              {/* LEFT */}
              <div className="mb-3 mb-md-0">
                <div className="d-flex align-items-center mb-1">
                  <span className="badge bg-light text-dark me-2">
                    Lesson {index + 1}
                  </span>
                  {isCompleted(l.id) ? (
                    <span className="badge bg-success">
                      <i className="bi bi-check-circle me-1"></i>
                      Completed
                    </span>
                  ) : (
                    <span className="badge bg-warning text-dark">
                      <i className="bi bi-clock me-1"></i>
                      Pending
                    </span>
                  )}
                </div>

                <h5 className="fw-bold mb-0">{l.title}</h5>
              </div>

              {/* RIGHT */}
              <div className="d-flex gap-2">
                <Link
                  to={`/lessons/${l.id}`}
                  className="btn btn-outline-primary btn-sm rounded-pill"
                >
                  <i className="bi bi-play-circle me-1"></i>
                  Watch
                </Link>

                <Link
                  to={`/student/lessons/${l.id}/quiz`}
                  className={`btn btn-sm rounded-pill ${
                    isCompleted(l.id)
                      ? "btn-success"
                      : "btn-outline-success"
                  }`}
                >
                  <i className="bi bi-ui-checks me-1"></i>
                  Quiz
                </Link>
              </div>

            </div>
          </div>
        ))
      )}
    </div>
  );
}
