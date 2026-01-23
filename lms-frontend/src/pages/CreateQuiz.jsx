import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function CreateQuiz() {
  const { lessonId } = useParams();

  const [quizId, setQuizId] = useState(null);
  const [title, setTitle] = useState("");
  const [question, setQuestion] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctOption: "A",
  });

  useEffect(() => {
    if (!lessonId) alert("Lesson ID missing");
  }, [lessonId]);

  const createQuiz = async () => {
    if (!title.trim()) return alert("Enter quiz title");

    try {
      const res = await api.post("/quizzes", {
        title,
        totalMarks: 100,
        lesson: { id: lessonId },
      });

      setQuizId(res.data.id);
      alert("Quiz created successfully");
    } catch (err) {
      alert("Failed to create quiz");
    }
  };

  const addQuestion = async () => {
    if (!quizId) return alert("Create quiz first");

    const values = Object.values(question);
    if (values.some(v => !v.toString().trim())) {
      return alert("Fill all question fields");
    }

    try {
      await api.post(`/quizzes/${quizId}/questions`, question);

      setQuestion({
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctOption: "A",
      });

      alert("Question added");
    } catch (err) {
      alert("Failed to add question");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">

          {/* MAIN CARD */}
          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">📝 Create Quiz</h4>
            </div>

            <div className="card-body">

              {/* CREATE QUIZ */}
              {!quizId && (
                <>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Quiz Title
                    </label>
                    <input
                      className="form-control"
                      placeholder="Enter quiz title"
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                    />
                  </div>

                  <button
                    className="btn btn-primary w-100"
                    onClick={createQuiz}
                  >
                    ➕ Create Quiz
                  </button>
                </>
              )}

              {/* ADD QUESTIONS */}
              {quizId && (
                <>
                  <div className="alert alert-success text-center">
                    Quiz Created Successfully ✅ <br />
                    <strong>Quiz ID:</strong> {quizId}
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Question
                    </label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Enter question"
                      value={question.question}
                      onChange={e =>
                        setQuestion({ ...question, question: e.target.value })
                      }
                    />
                  </div>

                  <div className="row">
                    {["A", "B", "C", "D"].map(opt => (
                      <div key={opt} className="col-md-6 mb-2">
                        <input
                          className="form-control"
                          placeholder={`Option ${opt}`}
                          value={question[`option${opt}`]}
                          onChange={e =>
                            setQuestion({
                              ...question,
                              [`option${opt}`]: e.target.value,
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Correct Option
                    </label>
                    <select
                      className="form-select"
                      value={question.correctOption}
                      onChange={e =>
                        setQuestion({
                          ...question,
                          correctOption: e.target.value,
                        })
                      }
                    >
                      <option value="A">Option A</option>
                      <option value="B">Option B</option>
                      <option value="C">Option C</option>
                      <option value="D">Option D</option>
                    </select>
                  </div>

                  <button
                    className="btn btn-success w-100"
                    onClick={addQuestion}
                  >
                    ➕ Add Question
                  </button>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
