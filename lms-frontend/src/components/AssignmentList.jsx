import { useEffect, useState } from "react";
import api from "../api/api";

export default function AssignmentList({ courseId, reload }) {

  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    loadAssignments();
  }, [courseId, reload]);

  const loadAssignments = async () => {
    const res = await api.get(`/assignments/course/${courseId}`);
    setAssignments(res.data);
  };

  if (assignments.length === 0) {
    return <p>No assignments yet</p>;
  }

  return (
    <div>
      <h5>Assignments</h5>

      {assignments.map((a, i) => (
        <div key={a.id} className="card mb-2">
          <div className="card-body">
            <strong>Q{i + 1}.</strong> {a.title}
          </div>
        </div>
      ))}
    </div>
  );
}
