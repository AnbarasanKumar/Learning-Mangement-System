package com.example.lms.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.example.lms.dto.EnrollmentDTO;
import com.example.lms.entity.*;
import com.example.lms.repository.*;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepo;
    private final UserRepository userRepo;
    private final CourseRepository courseRepo;
    private final ModelMapper modelMapper;

    // Convert entity to DTO
    private EnrollmentDTO toDto(Enrollment enrollment) {
        EnrollmentDTO dto = modelMapper.map(enrollment, EnrollmentDTO.class);
        dto.setStudentId(enrollment.getStudent().getId());
        dto.setStudentName(enrollment.getStudent().getName());
        dto.setCourseId(enrollment.getCourse().getId());
        dto.setCourseTitle(enrollment.getCourse().getTitle());
        return dto;
    }

    // Student enroll
    public EnrollmentDTO enroll(String studentEmail, Long courseId) {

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

        Enrollment saved = enrollmentRepo.save(enrollment);
        return toDto(saved);
    }

    // Student enrollments
    public List<EnrollmentDTO> studentEnrollments(String email) {
        return enrollmentRepo.findByStudent_Email(email)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // Instructor enrollments
    public List<EnrollmentDTO> instructorEnrollments(String email) {
        return enrollmentRepo.findByCourse_Instructor_Email(email)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }
}
