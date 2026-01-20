
import { useEffect, useState } from "react";
import api from "../api/api";

export default function Enrollments() {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = async () => {
    try {
      const res = await api.get("/enrollments/my"); // ✅ CORRECT API
      setEnrollments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>My Enrollments</h3>

      <ul className="list-group">
        {enrollments.map(e => (
          <li key={e.id} className="list-group-item">
            {e.course.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
