import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

/* Pages */
import Auth from "./pages/Auth";
import Courses from "./pages/Courses";
import Enrollments from "./pages/Enrollments";
import AdminDashboard from "./pages/AdminDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import StudentEnrollments from "./pages/StudentEnrollments";
import StudentDashboard from "./pages/StudentDashboard";
import Unauthorized from "./pages/Unauthorized";

/* Lessons */
import InstructorLessons from "./pages/InstructorLessons";
import LessonPlayer from "./pages/LessonPlayer";
import LessonList from "./pages/LessonList";

/* Quiz Pages */
import CreateQuiz from "./pages/CreateQuiz";
import QuizPage from "./pages/QuizPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Auth />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* ================= AUTHENTICATED USERS ================= */}
        <Route element={<ProtectedRoute />}>
          <Route path="/courses" element={<Courses />} />
          <Route path="/enrollments" element={<Enrollments />} />

          <Route
            path="/courses/:courseId/lessons"
            element={<LessonList />}
          />

          <Route
            path="/lessons/:lessonId"
            element={<LessonPlayer />}
          />
        </Route>

        {/* ================= ADMIN ================= */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* ================= INSTRUCTOR ================= */}
        <Route element={<ProtectedRoute allowedRoles={["INSTRUCTOR"]} />}>
          <Route path="/instructor" element={<InstructorDashboard />} />
          <Route
            path="/instructor/enrollments"
            element={<StudentEnrollments />}
          />
          <Route
            path="/instructor/courses/:courseId/lessons"
            element={<InstructorLessons />}
          />
          <Route
            path="/instructor/lessons/:lessonId/quiz"
            element={<CreateQuiz />}
          />
        </Route>

        {/* ================= STUDENT ================= */}
        <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
          <Route path="/student" element={<StudentDashboard />} />
          <Route
            path="/student/lessons/:lessonId/quiz"
            element={<QuizPage />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
