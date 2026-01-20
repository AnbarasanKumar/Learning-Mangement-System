package com.example.lms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.lms.entity.*;
import com.example.lms.repository.*;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepo;
    private final UserRepository userRepo;
    private final CourseRepository courseRepo;

    public Enrollment enroll(String studentEmail, Long courseId) {

        if (courseId == null) {
            throw new IllegalArgumentException("Course ID must not be null");
        }

        if (enrollmentRepo.existsByStudent_EmailAndCourse_Id(studentEmail, courseId)) {
            throw new RuntimeException("Already enrolled in this course");
        }

        User student = userRepo.findByEmail(studentEmail)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Enrollment enrollment = new Enrollment();
        enrollment.setStudent(student);
        enrollment.setCourse(course);
        enrollment.setProgress(0);

        return enrollmentRepo.save(enrollment);
    }

    public List<Enrollment> studentEnrollments(String email) {
        return enrollmentRepo.findByStudent_Email(email);
    }

    public List<Enrollment> instructorEnrollments(String email) {
        return enrollmentRepo.findByCourse_Instructor_Email(email);
    }
}
