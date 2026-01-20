package com.example.lms.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.context.SecurityContextHolder;
import com.example.lms.dto.EnrollmentRequest;
import com.example.lms.entity.Enrollment;
import com.example.lms.service.EnrollmentService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    // STUDENT → ENROLL
    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public Enrollment enroll(
            @RequestBody EnrollmentRequest request,
            Authentication auth
    ) {
        return enrollmentService.enroll(auth.getName(), request.getCourseId());
    }

    // STUDENT → MY ENROLLMENTS
    @GetMapping
    @PreAuthorize("hasRole('STUDENT')")
    public List<Enrollment> myEnrollments(Authentication auth) {
        return enrollmentService.studentEnrollments(auth.getName());
    }

    // INSTRUCTOR → STUDENT LIST
    @GetMapping("/instructor")
    public List<Enrollment> getInstructorEnrollments() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return enrollmentService.instructorEnrollments(email);
    }

}
