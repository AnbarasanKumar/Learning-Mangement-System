import { useParams } from "react-router-dom";
import { useState } from "react";
import AddMCQQuestion from "../components/AddMCQQuestion";
import MCQQuestionList from "../components/MCQQuestionList";

export default function AssignmentQuestions() {

  const { assignmentId } = useParams();
  const role = localStorage.getItem("role");
  const [reload, setReload] = useState(false);

  return (
    <div className="container mt-4">

      <h3 className="fw-bold mb-4">📝 Assignment Questions</h3>

      {role === "INSTRUCTOR" && (
        <AddMCQQuestion
          assignmentId={assignmentId}
          onSuccess={() => setReload(!reload)}
        />
      )}

      <MCQQuestionList
        assignmentId={assignmentId}
        reload={reload}
      />

    </div>
  );
}
