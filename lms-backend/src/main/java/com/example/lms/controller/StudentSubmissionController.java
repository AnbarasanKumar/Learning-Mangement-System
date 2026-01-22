package com.example.lms.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.lms.entity.*;
import com.example.lms.service.*;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/submissions")
@RequiredArgsConstructor
@CrossOrigin("*")
public class StudentSubmissionController {

    private final StudentAssignmentSubmissionService service;

    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public StudentAssignmentSubmission submit(
            @RequestParam Long questionId,
            @RequestParam String option,
            @RequestParam Long studentId
    ) {
        return service.submitAnswer(studentId, questionId, option);
    }
}

