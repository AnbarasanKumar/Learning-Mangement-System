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

      setLessons(lessonRes.data);
      setProgress(progressRes.data);
    } catch (err) {
      alert("Unable to load lessons ");
    } finally {
      setLoading(false);
    }
  };

  const isCompleted = (lessonId) =>
    progress.some(p => p.lesson.id === lessonId && p.completed);

  if (loading) return <p className="text-center mt-5">Loading lessons...</p>;

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-4">📘 Course Lessons</h3>

      {lessons.length === 0 ? (
        <p className="text-muted">No lessons available.</p>
      ) : (
        lessons.map(l => (
          <div key={l.id} className="card mb-3 shadow-sm border-0">
            <div className="card-body d-flex justify-content-between align-items-center">

              {/* LEFT */}
              <div>
                <h5 className="fw-bold mb-1">{l.title}</h5>

                {isCompleted(l.id) ? (
                  <span className="badge bg-success">Completed</span>
                ) : (
                  <span className="badge bg-warning text-dark">Pending</span>
                )}
              </div>

              {/* RIGHT */}
              <div>
                {/* WATCH LESSON */}
                <Link
                  to={`/lessons/${l.id}`}
                  className="btn btn-primary btn-sm me-2"
                >
                  Watch Lesson
                </Link>
                {/* QUIZ BUTTON (Student) */}
                <Link
                  to={`/student/lessons/${l.id}/quiz`}
                  className="btn btn-success btn-sm"
                >
                  Attend Quiz
                </Link>

                {/* 🔒 OPTIONAL: only after completion
                {isCompleted(l.id) && (
                  <Link
                    to={`/student/lessons/${l.id}/quiz`}
                    className="btn btn-success btn-sm"
                  >
                    Attend Quiz
                  </Link>
                )}
                */}

              </div>

            </div>
          </div>
        ))
      )}
    </div>
  );
}
