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
    correctOption: "A"
  });

  useEffect(() => {
    if (!lessonId) {
      alert("Lesson ID missing");
    }
  }, [lessonId]);

  const createQuiz = async () => {
    if (!title.trim()) {
      alert("Enter quiz title");
      return;
    }

    try {
      const res = await api.post("/quizzes", {
        title,
        totalMarks: 100,
        lesson: { id: lessonId }
      });

      setQuizId(res.data.id);
      alert("Quiz created successfully");

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to create quiz");
    }
  };

  const addQuestion = async () => {
    if (!quizId) return alert("Create quiz first");

    if (
      !question.question.trim() ||
      !question.optionA.trim() ||
      !question.optionB.trim() ||
      !question.optionC.trim() ||
      !question.optionD.trim()
    ) {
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
        correctOption: "A"
      });

      alert("Question added");

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to add question");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Create Quiz</h3>

      {!quizId && (
        <>
          <input
            className="form-control mb-2"
            placeholder="Quiz Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <button className="btn btn-primary" onClick={createQuiz}>
            Create Quiz
          </button>
        </>
      )}

      {quizId && (
        <>
          <input className="form-control mb-2"
            placeholder="Question"
            value={question.question}
            onChange={e => setQuestion({ ...question, question: e.target.value })}
          />

          {["A","B","C","D"].map(opt => (
            <input key={opt} className="form-control mb-1"
              placeholder={`Option ${opt}`}
              value={question[`option${opt}`]}
              onChange={e => setQuestion({ ...question, [`option${opt}`]: e.target.value })}
            />
          ))}

          <select className="form-control mb-2"
            value={question.correctOption}
            onChange={e => setQuestion({ ...question, correctOption: e.target.value })}
          >
            <option>A</option><option>B</option><option>C</option><option>D</option>
          </select>

          <button className="btn btn-success" onClick={addQuestion}>
            Add Question
          </button>
        </>
      )}
    </div>
  );
}
