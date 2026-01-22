import { useParams } from "react-router-dom";
import { useState } from "react";
import AssignmentForm from "../components/AssignmentForm";
import AssignmentList from "../components/AssignmentList";

export default function CourseAssignments() {

  const { courseId } = useParams();
  const role = localStorage.getItem("role");
  const [reload, setReload] = useState(false);

  return (
    <div className="container mt-4">
      <h3 className="fw-bold mb-4">📚 Course Assignments</h3>

      {role === "INSTRUCTOR" && (
        <AssignmentForm
          courseId={courseId}
          onSuccess={() => setReload(!reload)}
        />
      )}

      <AssignmentList
        courseId={courseId}
        reload={reload}
      />
    </div>
  );
}
