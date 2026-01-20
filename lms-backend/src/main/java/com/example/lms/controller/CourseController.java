package com.example.lms.controller;


import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import com.example.lms.entity.Course;
import com.example.lms.service.CourseService;

import lombok.RequiredArgsConstructor;
@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173") // 🔴 IMPORTANT
public class CourseController {

    private final CourseService service;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Course> getAll() {
        return service.getAll();
    }

    @GetMapping("/approved")
    @PreAuthorize("hasRole('STUDENT')")
    public List<Course> approvedCourses() {
        return service.getApprovedCourses();
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public List<Course> myCourses(Authentication auth) {
        return service.getMyCourses(auth.getName());
    }

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public Course create(@RequestBody Course course, Authentication auth) {
        return service.save(course, auth.getName());
    }

    @PutMapping("/approve/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void approve(@PathVariable Long id) {
        service.approveCourse(id);
    }
}
