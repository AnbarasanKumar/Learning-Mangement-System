import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Auth from "./pages/Auth";
import Courses from "./pages/Courses";
import Enrollments from "./pages/Enrollments";
import AdminDashboard from "./pages/AdminDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import StudentEnrollments from "./pages/StudentEnrollments";
import StudentDashboard from "./pages/StudentDashboard";
import Unauthorized from "./pages/Unauthorized";

import InstructorLessons from "./pages/InstructorLessons";
import LessonPlayer from "./pages/LessonPlayer";
import LessonList from "./pages/LessonList";
import CourseAssignments from "./pages/CourseAssignments";
import AssignmentQuestions from "./pages/AssignmentQuestions";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Auth />} />


        {/* ================= AUTHENTICATED USERS ================= */}
        <Route element={<ProtectedRoute />}>

          <Route path="/courses" element={<Courses />} />
          <Route path="/enrollments" element={<Enrollments />} />

<Route
  path="/assignments/:assignmentId/questions"
  element={<AssignmentQuestions />}
/>

          {/* COURSE LESSONS */}
          <Route
            path="/courses/:courseId/lessons"
            element={<LessonList />}
          />

          {/* LESSON PLAYER */}
          <Route
            path="/lessons/:lessonId"
            element={<LessonPlayer />}
          />

          {/* COURSE ASSIGNMENTS (Student + Instructor) */}
          <Route
            path="/courses/:courseId/assignments"
            element={<CourseAssignments />}
          />

        </Route>


        {/* ================= ADMIN ================= */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>


        {/* ================= INSTRUCTOR ================= */}
        <Route element={<ProtectedRoute allowedRoles={["INSTRUCTOR"]} />}>
          <Route path="/instructor" element={<InstructorDashboard />} />
          <Route path="/instructor/enrollments" element={<StudentEnrollments />} />

          {/* MANAGE LESSONS */}
          <Route
            path="/instructor/courses/:courseId/lessons"
            element={<InstructorLessons />}
          />
        </Route>


        {/* ================= STUDENT ================= */}
        <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
          <Route path="/student" element={<StudentDashboard />} />
        </Route>


        {/* ================= FALLBACK ================= */}
        <Route path="/unauthorized" element={<Unauthorized />} />

      </Routes>
    </BrowserRouter>
  );
}
