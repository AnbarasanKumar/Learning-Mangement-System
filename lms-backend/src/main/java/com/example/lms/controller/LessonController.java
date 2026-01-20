package com.example.lms.controller;

import com.example.lms.entity.Lesson;
import com.example.lms.service.LessonService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/lessons")
@RequiredArgsConstructor
public class LessonController {

    private final LessonService service;

    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN','INSTRUCTOR','STUDENT')")
    public List<Lesson> byCourse(@PathVariable Long courseId) {
        return service.getByCourse(courseId);
    }

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public Lesson create(@RequestBody Lesson lesson) {
        return service.save(lesson);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
