import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";

export default function QuizPage() {
  const { lessonId } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuiz();
  }, []);

  const loadQuiz = async () => {
    try {
      const quizRes = await api.get(`/quizzes/lesson/${lessonId}`);
      setQuiz(quizRes.data);

      const quesRes = await api.get(`/quizzes/${quizRes.data.id}/questions`);
      setQuestions(quesRes.data);
    } catch (err) {
      alert("Quiz not available for this lesson");
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const submitQuiz = async () => {
    let score = 0;

    questions.forEach(q => {
      if (answers[q.id] === q.correctOption) score += 10;
    });

    try {
      await api.post(`/quizzes/${quiz.id}/submit?score=${score}`);
      alert(`🎉 Quiz submitted successfully!\nYour Score: ${score}`);
      navigate(-1);
    } catch (err) {
      alert("Quiz submission failed");
    }
  };

  if (loading)
    return <p className="text-center mt-5 fw-semibold">Loading quiz...</p>;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          {/* QUIZ HEADER */}
          <div className="card shadow border-0 mb-4">
            <div className="card-body text-center">
              <h3 className="fw-bold mb-1">📝 {quiz.title}</h3>
              <p className="text-muted mb-0">
                Total Questions: {questions.length}
              </p>
            </div>
          </div>

          {/* QUESTIONS */}
          {questions.map((q, index) => (
            <div key={q.id} className="card shadow-sm border-0 mb-4">
              <div className="card-body">

                <h5 className="fw-bold mb-3">
                  {index + 1}. {q.question}
                </h5>

                {["A", "B", "C", "D"].map(opt => (
                  <div
                    key={opt}
                    className="form-check mb-2 ps-4"
                  >
                    <input
                      className="form-check-input"
                      type="radio"
                      name={`question-${q.id}`}
                      id={`${q.id}-${opt}`}
                      checked={answers[q.id] === opt}
                      onChange={() =>
                        setAnswers({ ...answers, [q.id]: opt })
                      }
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`${q.id}-${opt}`}
                    >
                      <strong>{opt}.</strong> {q[`option${opt}`]}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* SUBMIT BUTTON */}
          <div className="d-grid mb-5">
            <button
              className="btn btn-success btn-lg"
              onClick={submitQuiz}
            >
              🚀 Submit Quiz
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
