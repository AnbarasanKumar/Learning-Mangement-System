import { useState } from "react";
import api from "../api/api";

export default function AddMCQQuestion({ courseId, onSuccess }) {

  const [form, setForm] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctOption: "A",
    marks: 1
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/mcq-questions", {
        ...form,
        course: { id: courseId }
      });

      alert("MCQ Question added!");
      setForm({
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctOption: "A",
        marks: 1
      });

      onSuccess();
    } catch (err) {
      alert("Failed to add question");
    }
  };

  return (
    <div className="card mb-4 border-0 shadow-sm rounded-4">
      <div className="card-body">

        <h6 className="fw-bold mb-3">➕ Add MCQ Question</h6>

        <form onSubmit={submit}>
          <input
            className="form-control mb-2"
            placeholder="Question"
            value={form.question}
            onChange={e => setForm({ ...form, question: e.target.value })}
          />

          <input
            className="form-control mb-2"
            placeholder="Option A"
            value={form.optionA}
            onChange={e => setForm({ ...form, optionA: e.target.value })}
          />

          <input
            className="form-control mb-2"
            placeholder="Option B"
            value={form.optionB}
            onChange={e => setForm({ ...form, optionB: e.target.value })}
          />

          <input
            className="form-control mb-2"
            placeholder="Option C"
            value={form.optionC}
            onChange={e => setForm({ ...form, optionC: e.target.value })}
          />

          <input
            className="form-control mb-3"
            placeholder="Option D"
            value={form.optionD}
            onChange={e => setForm({ ...form, optionD: e.target.value })}
          />

          <div className="d-flex gap-3 mb-3">
            <select
              className="form-select"
              value={form.correctOption}
              onChange={e =>
                setForm({ ...form, correctOption: e.target.value })
              }
            >
              <option value="A">Correct: A</option>
              <option value="B">Correct: B</option>
              <option value="C">Correct: C</option>
              <option value="D">Correct: D</option>
            </select>

            <input
              type="number"
              min="1"
              className="form-control"
              placeholder="Marks"
              value={form.marks}
              onChange={e =>
                setForm({ ...form, marks: e.target.value })
              }
            />
          </div>

          <button className="btn btn-primary rounded-pill w-100">
            Save Question
          </button>
        </form>

      </div>
    </div>
  );
}
