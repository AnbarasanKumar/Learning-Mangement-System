package com.example.lms.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.lms.entity.*;

import com.example.lms.service.*;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/assignments")
@RequiredArgsConstructor
public class AssignmentController {

    private final AssignmentService service;

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public Assignment create(@RequestBody Assignment assignment) {
        return service.save(assignment);
    }

    @GetMapping("/course/{id}")
    @PreAuthorize("hasAnyRole('STUDENT','INSTRUCTOR')")
    public List<Assignment> byCourse(@PathVariable Long id) {
        return service.getByCourse(id);
    }
}
