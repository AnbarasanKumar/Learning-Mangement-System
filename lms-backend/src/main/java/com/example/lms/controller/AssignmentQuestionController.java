package com.example.lms.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.lms.entity.AssignmentQuestion;
import com.example.lms.service.AssignmentQuestionService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/assignment-questions")
@RequiredArgsConstructor
@CrossOrigin("*")
public class AssignmentQuestionController {

    private final AssignmentQuestionService service;

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public AssignmentQuestion create(@RequestBody AssignmentQuestion q) {
        return service.save(q);
    }

    @GetMapping("/assignment/{id}")
    @PreAuthorize("hasAnyRole('STUDENT','INSTRUCTOR')")
    public List<AssignmentQuestion> byAssignment(@PathVariable Long id) {
        return service.getByAssignment(id);
    }
}
