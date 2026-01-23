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

  /* ================= LOAD LESSON ================= */
  useEffect(() => {
    loadLesson();
  }, [lessonId]);

  const loadLesson = async () => {
    try {
      const res = await api.get(`/lessons/${lessonId}`);
      setLesson(res.data);
    } catch (err) {
      alert("Unable to load lesson");
    } finally {
      setLoading(false);
    }
  };

  /* ================= MARK COMPLETE ================= */
  const markComplete = async () => {
    try {
      await api.post(`/lessons/${lessonId}/complete`);
      setCompleted(true);
      loadQuiz(); // 🔥 Load quiz only after completion
    } catch (err) {
      alert("Failed to mark completion");
    }
  };

  /* ================= LOAD QUIZ ================= */
  const loadQuiz = async () => {
    try {
      const res = await api.get(`/quizzes/lesson/${lessonId}`);
      setQuiz(res.data);
    } catch (err) {
      console.log("No quiz available for this lesson");
    }
  };

  /* ================= HANDLE ANSWER ================= */
  const handleChange = (qId, option) => {
    setAnswers(prev => ({
      ...prev,
      [qId]: option
    }));
  };

  /* ================= SUBMIT QUIZ ================= */
  const submitQuiz = async () => {
    try {
      const res = await api.post(`/quizzes/${quiz.id}/submit`, {
        answers
      });
      setScore(res.data.score);
      alert("Quiz submitted successfully 🎉");
    } catch (err) {
      alert("Quiz submission failed ❌");
    }
  };

  /* ================= VIDEO URL ================= */
  const getEmbedUrl = (url) => {
    if (!url) return null;

    if (url.includes("youtube.com/watch")) {
      return `https://www.youtube.com/embed/${url.split("v=")[1]}`;
    }
    if (url.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${url.split("youtu.be/")[1]}`;
    }
    return url;
  };

  /* ================= UI ================= */
  if (loading) return <p className="text-center mt-5">Loading lesson...</p>;
  if (!lesson) return <p className="text-danger">Lesson not found</p>;

  return (
    <div className="container mt-4">

      <h3 className="fw-bold mb-3">{lesson.title}</h3>

      {/* ================= VIDEO ================= */}
      {lesson.videoUrl && (
        <div className="text-center mb-4">
          <iframe
            width="800"
            height="450"
            src={getEmbedUrl(lesson.videoUrl)}
            title="Lesson Video"
            allowFullScreen
          />
        </div>
      )}

      <p className="text-muted">{lesson.content}</p>

      {/* ================= COMPLETE BUTTON ================= */}
      {!completed && (
        <button className="btn btn-success mt-3" onClick={markComplete}>
          Mark as Completed
        </button>
      )}

      {/* ================= QUIZ SECTION ================= */}
      {completed && quiz && (
        <div className="card mt-4 shadow-sm">
          <div className="card-body">

            <h5 className="fw-bold mb-3">📝 Lesson Quiz</h5>

            {quiz.questions.map((q, index) => (
              <div key={q.id} className="mb-3">
                <p className="fw-semibold">
                  {index + 1}. {q.question}
                </p>

                {q.options.map(opt => (
                  <div key={opt} className="form-check">
                    <input
                      type="radio"
                      name={`q-${q.id}`}
                      className="form-check-input"
                      onChange={() => handleChange(q.id, opt)}
                    />
                    <label className="form-check-label">{opt}</label>
                  </div>
                ))}
              </div>
            ))}

            {score === null ? (
              <button className="btn btn-primary" onClick={submitQuiz}>
                Submit Quiz
              </button>
            ) : (
              <div className="alert alert-success mt-3">
                🎯 Your Score: <strong>{score}</strong>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
