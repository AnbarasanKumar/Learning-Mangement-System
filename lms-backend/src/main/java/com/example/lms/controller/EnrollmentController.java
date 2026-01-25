package com.example.lms.controller;

import com.example.lms.dto.EnrollmentDTO;
import com.example.lms.dto.EnrollmentRequest;
import com.example.lms.service.EnrollmentService;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
@CrossOrigin("*")
public class EnrollmentController {

    private final EnrollmentService service;

    // STUDENT ENROLL
    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public EnrollmentDTO enroll(@RequestBody EnrollmentRequest request, Principal principal) {
        return service.enroll(principal.getName(), request.getCourseId());
    }

    // STUDENT → MY ENROLLMENTS
    @GetMapping("/student")
    @PreAuthorize("hasRole('STUDENT')")
    public List<EnrollmentDTO> studentEnrollments(Principal principal) {
        return service.studentEnrollments(principal.getName());
    }

    // INSTRUCTOR → STUDENT LIST
    @GetMapping("/instructor")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public List<EnrollmentDTO> instructorEnrollments(Principal principal) {
        return service.instructorEnrollments(principal.getName());
    }
}
