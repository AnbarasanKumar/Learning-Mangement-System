package com.example.lms.controller;

import com.example.lms.dto.LessonDTO;
import com.example.lms.dto.LessonProgressDTO;
import com.example.lms.entity.*;
import com.example.lms.repository.*;
import com.example.lms.service.LessonService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/lessons")
@RequiredArgsConstructor
@CrossOrigin("*")
public class LessonController {

    private final LessonService service;
    private final EnrollmentRepository enrollmentRepo;
    private final UserRepository userRepo;
    private final LessonRepository lessonRepo;

    /* ================= GET LESSONS ================= */

    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN','INSTRUCTOR','STUDENT')")
    public List<LessonDTO> byCourse(@PathVariable Long courseId, Principal principal) {

        User user = userRepo.findByEmail(principal.getName()).orElseThrow();

        boolean enrolled =
                enrollmentRepo.existsByStudent_EmailAndCourse_Id(
                        principal.getName(), courseId);

        if (user.getRole().name().equals("STUDENT") && !enrolled) {
            throw new RuntimeException("Not enrolled");
        }

        return service.getByCourse(courseId);
    }

    @GetMapping("/{lessonId}")
    @PreAuthorize("hasAnyRole('ADMIN','INSTRUCTOR','STUDENT')")
    public LessonDTO getLesson(@PathVariable Long lessonId, Principal principal) {

        Lesson lesson = lessonRepo.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));

        User user = userRepo.findByEmail(principal.getName()).orElseThrow();

        if (user.getRole().name().equals("STUDENT")) {
            boolean enrolled =
                    enrollmentRepo.existsByStudent_EmailAndCourse_Id(
                            principal.getName(), lesson.getCourse().getId());

            if (!enrolled) {
                throw new RuntimeException("Not enrolled");
            }
        }

        return service.getById(lessonId);
    }

    /* ================= CRUD ================= */

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public LessonDTO create(@RequestBody Lesson lesson) {
        return service.save(lesson);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public LessonDTO update(@PathVariable Long id, @RequestBody Lesson lesson) {
        return service.update(id, lesson);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    /* ================= PROGRESS ================= */

    @PostMapping("/{lessonId}/complete")
    @PreAuthorize("hasRole('STUDENT')")
    public void complete(@PathVariable Long lessonId, Principal principal) {
        User student = userRepo.findByEmail(principal.getName()).orElseThrow();
        Lesson lesson = lessonRepo.findById(lessonId).orElseThrow();
        service.markLessonCompleted(lesson, student);
    }

    @GetMapping("/progress/{courseId}")
    @PreAuthorize("hasRole('STUDENT')")
    public List<LessonProgressDTO> progress(
            @PathVariable Long courseId, Principal principal) {

        User student = userRepo.findByEmail(principal.getName()).orElseThrow();
        return service.getProgress(student, courseId);
    }
}
