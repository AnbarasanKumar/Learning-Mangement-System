import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function CourseLessons() {

  const { courseId } = useParams();
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    loadLessons();
  }, []);

  const loadLessons = async () => {
    try {
      const res = await api.get(`/lessons/course/${courseId}`);
      setLessons(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h3>📚 Course Lessons</h3>

      {lessons.length === 0 && <p>No lessons available</p>}

      {lessons.map(l => (
        <div key={l.id} className="card mb-3">
          <div className="card-body">
            <h5>{l.title}</h5>
            <p>{l.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
