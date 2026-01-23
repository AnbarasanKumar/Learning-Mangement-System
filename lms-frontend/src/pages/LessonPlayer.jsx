import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function LessonPlayer() {
  const { lessonId } = useParams();

  const [lesson, setLesson] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    loadLesson();
  }, [lessonId]);

  const loadLesson = async () => {
    try {
      const res = await api.get(`/lessons/${lessonId}`);
      setLesson(res.data);
    } catch {
      alert("Unable to load lesson");
    } finally {
      setLoading(false);
    }
  };

  const markComplete = async () => {
    try {
      await api.post(`/lessons/${lessonId}/complete`);
      setCompleted(true);
      loadQuiz();
    } catch {
      alert("Failed to mark completion");
    }
  };

  const loadQuiz = async () => {
    try {
      const res = await api.get(`/quizzes/lesson/${lessonId}`);
      setQuiz(res.data);
    } catch {
      console.log("No quiz available");
    }
  };

  const handleChange = (qId, option) => {
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const submitQuiz = async () => {
    try {
      const res = await api.post(`/quizzes/${quiz.id}/submit`, { answers });
      setScore(res.data.score);
    } catch {
      alert("Quiz submission failed");
    }
  };

  const getEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes("youtube.com/watch"))
      return `https://www.youtube.com/embed/${url.split("v=")[1]}`;
    if (url.includes("youtu.be"))
      return `https://www.youtube.com/embed/${url.split("youtu.be/")[1]}`;
    return url;
  };

  if (loading)
    return <p className="text-center mt-5 fw-semibold">Loading lesson...</p>;

  if (!lesson)
    return <p className="text-danger text-center">Lesson not found</p>;

  return (
    <div className="container mt-4 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-9">

          {/* LESSON HEADER */}
          <div className="card shadow border-0 mb-4">
            <div className="card-body">
              <h3 className="fw-bold mb-1">📘 {lesson.title}</h3>
              <p className="text-muted mb-0">{lesson.content}</p>
            </div>
          </div>

          {/* VIDEO */}
          {lesson.videoUrl && (
            <div className="card shadow-sm border-0 mb-4">
              <div className="ratio ratio-16x9">
                <iframe
                  src={getEmbedUrl(lesson.videoUrl)}
                  title="Lesson Video"
                  allowFullScreen
                />
              </div>
            </div>
          )}

          {/* COMPLETE BUTTON */}
          {!completed && (
            <div className="d-grid mb-4">
              <button
                className="btn btn-success btn-lg"
                onClick={markComplete}
              >
                ✅ Mark Lesson as Completed
              </button>
            </div>
          )}

          {/* QUIZ SECTION */}
          {completed && quiz && (
            <div className="card shadow border-0">
              <div className="card-body">

                <h4 className="fw-bold mb-4">📝 Lesson Quiz</h4>

                {quiz.questions.map((q, index) => (
                  <div key={q.id} className="mb-4">
                    <p className="fw-semibold">
                      {index + 1}. {q.question}
                    </p>

                    {q.options.map(opt => (
                      <div className="form-check ms-3 mb-1" key={opt}>
                        <input
                          className="form-check-input"
                          type="radio"
                          name={`q-${q.id}`}
                          checked={answers[q.id] === opt}
                          onChange={() => handleChange(q.id, opt)}
                        />
                        <label className="form-check-label">
                          {opt}
                        </label>
                      </div>
                    ))}
                  </div>
                ))}

                {score === null ? (
                  <div className="d-grid">
                    <button
                      className="btn btn-primary btn-lg"
                      onClick={submitQuiz}
                    >
                      🚀 Submit Quiz
                    </button>
                  </div>
                ) : (
                  <div className="alert alert-success text-center mt-3">
                    🎯 Your Score: <strong>{score}</strong>
                  </div>
                )}

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
