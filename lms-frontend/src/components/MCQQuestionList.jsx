import { useEffect, useState } from "react";
import api from "../api/api";

export default function MCQQuestionList({ courseId, reload }) {

  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    load();
  }, [courseId, reload]);

  const load = async () => {
    try {
      const res = await api.get(`/mcq-questions/course/${courseId}`);
      setQuestions(res.data);
    } catch {
      console.error("Failed to load MCQs");
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-body">

        <h6 className="fw-bold mb-3">📋 MCQ Questions</h6>

        {questions.length === 0 ? (
          <div className="alert alert-info">
            No MCQ questions added yet
          </div>
        ) : (
          questions.map((q, index) => (
            <div key={q.id} className="mb-3 p-3 bg-light rounded-3">

              <p className="fw-semibold mb-2">
                {index + 1}. {q.question}
              </p>

              <ul className="small mb-2">
                <li>A. {q.optionA}</li>
                <li>B. {q.optionB}</li>
                <li>C. {q.optionC}</li>
                <li>D. {q.optionD}</li>
              </ul>

              <span className="badge bg-success">
                Correct: {q.correctOption}
              </span>
              <span className="badge bg-secondary ms-2">
                Marks: {q.marks}
              </span>

            </div>
          ))
        )}

      </div>
    </div>
  );
}
