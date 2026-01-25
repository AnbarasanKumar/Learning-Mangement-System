package com.example.lms.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;

import com.example.lms.dto.CourseDTO;
import com.example.lms.service.CourseService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class CourseController {

    private final CourseService service;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<CourseDTO> getAll() {
        return service.getAll();
    }

    @GetMapping("/approved")
    @PreAuthorize("hasRole('STUDENT')")
    public List<CourseDTO> approvedCourses() {
        return service.getApprovedCourses();
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public List<CourseDTO> myCourses(Authentication auth) {
        return service.getMyCourses(auth.getName());
    }

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public CourseDTO create(@RequestBody CourseDTO courseDTO, Authentication auth) {
        return service.save(courseDTO, auth.getName());
    }

    @PutMapping("/approve/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void approve(@PathVariable Long id) {
        service.approveCourse(id);
    }
}
