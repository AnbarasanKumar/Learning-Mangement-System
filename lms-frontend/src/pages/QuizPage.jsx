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
      navigate(-1); // go back
    } finally {
      setLoading(false);
    }
  };

  const submitQuiz = async () => {
    let score = 0;

    questions.forEach(q => {
      if (answers[q.id] === q.correctOption) {
        score += 10;
      }
    });

    try {
      await api.post(`/quizzes/${quiz.id}/submit?score=${score}`);
      alert(`Quiz submitted successfully 🎉\nScore: ${score}`);
      navigate(-1);
    } catch (err) {
      alert("Quiz submission failed");
    }
  };

  if (loading) return <p className="text-center mt-5">Loading quiz...</p>;

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-3">{quiz.title}</h3>

      {questions.map(q => (
        <div key={q.id} className="card mb-3 p-3">
          <p className="fw-bold">{q.question}</p>

          {["A","B","C","D"].map(opt => (
            <label key={opt} className="d-block">
              <input
                type="radio"
                name={q.id}
                value={opt}
                onChange={() =>
                  setAnswers({ ...answers, [q.id]: opt })
                }
              />{" "}
              {q[`option${opt}`]}
            </label>
          ))}
        </div>
      ))}

      <button className="btn btn-success mt-3" onClick={submitQuiz}>
        Submit Quiz
      </button>
    </div>
  );
}
