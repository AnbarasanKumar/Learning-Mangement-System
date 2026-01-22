import { useState } from "react";
import api from "../api/api";

export default function AssignmentForm({ courseId, onSuccess }) {

  const [title, setTitle] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/assignments", {
      title,
      course: { id: courseId } // ✅ VERY IMPORTANT
    });

    setTitle("");
    onSuccess();
  };

  return (
    <form onSubmit={submit} className="mb-4">
      <h5>Create Assignment</h5>

      <input
        className="form-control mb-2"
        placeholder="Enter assignment question"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="btn btn-primary">
        Create
      </button>
    </form>
  );
}
