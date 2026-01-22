import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get("/courses").then(res => setCourses(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Courses</h3>

      <table className="table table-bordered table-hover">
        <thead className="table-light">
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Lessons</th>
          </tr>
        </thead>

        <tbody>
          {courses.map(course => (
            <tr key={course.id}>
              <td>{course.title}</td>
              <td>{course.description}</td>
              <td>
                <Link
                  to={`/courses/${course.id}/lessons`}
                  className="btn btn-info btn-sm"
                >
                  View Lessons
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
