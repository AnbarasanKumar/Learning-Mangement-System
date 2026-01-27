📚 Learning Management System (LMS)

A role-based Learning Management System built using Spring Boot, Spring Security (JWT), JPA, MySQL, and React.
Supports Admin, Instructor, and Student roles with full course, lesson, enrollment, and quiz management.

🚀 Features
🔐 Authentication & Authorization

JWT-based authentication

Secure login & registration

Role-based access control:

ADMIN

INSTRUCTOR

STUDENT

👤 Roles & Permissions
👑 Admin

View all courses

Approve instructor-created courses

👨‍🏫 Instructor

Create and manage courses

Add lessons to courses

Create quizzes and quiz questions

View enrolled students

👨‍🎓 Student

Register & login

View approved courses

Enroll in courses

Watch lessons (only if enrolled)

Attempt quizzes

View quiz scores

Track lesson progress

🧩 Tech Stack
Backend

Java 17

Spring Boot

Spring Security (JWT)

Spring Data JPA

ModelMapper

Lombok

MySQL

Frontend

React

Axios

Ant Design / Custom UI

🗂 Project Structure
com.example.lms
│
├── controller
│   ├── AuthController
│   ├── CourseController
│   ├── EnrollmentController
│   ├── LessonController
│   └── QuizController
│
├── service
├── repository
├── entity
├── dto
├── security
│   ├── JwtUtil
│   ├── CustomUserDetails
│   └── SecurityConfig
│
├── exception
│   └── GlobalExceptionHandler
│
└── LMSApplication.java

🌐 API Endpoints (Summary)
🔑 Auth
Method	Endpoint	Description
POST	/api/auth/register	User registration
POST	/api/auth/login	Login & JWT token
📘 Courses
Role	Method	Endpoint
Admin	GET	/api/courses
Admin	PUT	/api/courses/approve/{id}
Instructor	POST	/api/courses
Instructor	GET	/api/courses/my
Student	GET	/api/courses/approved
🧑‍🎓 Enrollment
Role	Method	Endpoint
Student	POST	/api/enrollments
Student	GET	/api/enrollments/student
Instructor	GET	/api/enrollments/instructor
📖 Lessons
Role	Method	Endpoint
All	GET	/api/lessons/course/{courseId}
Student	POST	/api/lessons/{lessonId}/complete
Student	GET	/api/lessons/progress/{courseId}
Instructor	POST	/api/lessons
Instructor	PUT	/api/lessons/{id}
Instructor	DELETE	/api/lessons/{id}
📝 Quizzes
Role	Method	Endpoint
Instructor	POST	/api/quizzes
Instructor	POST	/api/quizzes/{quizId}/questions
Student	GET	/api/quizzes/lesson/{lessonId}
Student	POST	/api/quizzes/{quizId}/submit
Student	GET	/api/quizzes/{quizId}/my-score
⚠️ Global Exception Handling

Handled using @RestControllerAdvice:

Runtime exceptions

Access denied (403)

Unauthorized access

Internal server errors

Sample Error Response
{
  "timestamp": "2026-01-27T10:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Not enrolled"
}

🛢 Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/lms_db
spring.datasource.username=root
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

▶️ How to Run
Backend
mvn clean install
mvn spring-boot:run

Frontend
npm install
npm run dev

🔐 Security Notes

JWT token must be sent in header:

Authorization: Bearer <token>


Access is strictly role-based using @PreAuthorize

📌 Future Enhancements

Certificate generation

Video streaming

Assignment upload

Pagination & search

Email notifications

👨‍💻 Author

                                                                                                                                                                          -Anbarasan Kumar
                                                                                                                                                        Java | Spring Boot | React | MySQL
