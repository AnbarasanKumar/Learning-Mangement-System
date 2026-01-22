package com.example.lms.controller;

import com.example.lms.entity.Lesson;
import com.example.lms.entity.LessonProgress;
import com.example.lms.entity.User;
import com.example.lms.service.LessonService;
import com.example.lms.repository.EnrollmentRepository;
import com.example.lms.repository.LessonProgressRepository;
import com.example.lms.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/lessons")
@RequiredArgsConstructor
public class LessonController {

    private final LessonService service;
    private final EnrollmentRepository enrollmentRepo;
    private final LessonProgressRepository progressRepo;
    private final UserRepository userRepo;

    // 1) Get lessons by course
    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN','INSTRUCTOR','STUDENT')")
    public List<Lesson> byCourse(@PathVariable Long courseId, Principal principal) {

        String email = principal.getName();
        User user = userRepo.findByEmail(email).orElseThrow();

        boolean enrolled = enrollmentRepo.existsByStudent_EmailAndCourse_Id(email, courseId);

        if (!enrolled && user.getRole().name().equals("STUDENT")) {
            throw new RuntimeException("You are not enrolled in this course");
        }

        return service.getByCourse(courseId);
    }

    // 2) Get lesson by id
    @GetMapping("/{lessonId}")
    @PreAuthorize("hasAnyRole('ADMIN','INSTRUCTOR','STUDENT')")
    public Lesson getLessonById(@PathVariable Long lessonId, Principal principal) {

        String email = principal.getName();
        User user = userRepo.findByEmail(email).orElseThrow();

        Lesson lesson = service.getById(lessonId);

        if (user.getRole().name().equals("STUDENT")) {
            boolean enrolled = enrollmentRepo.existsByStudent_EmailAndCourse_Id(
                    email,
                    lesson.getCourse().getId()
            );

            if (!enrolled) {
                throw new RuntimeException("You are not enrolled in this course");
            }
        }

        return lesson;
    }

    // 3) Update lesson (PUT)
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public Lesson update(@PathVariable Long id, @RequestBody Lesson lesson) {
        return service.update(id, lesson);
    }

    // 4) Create lesson (POST)
    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public Lesson create(@RequestBody Lesson lesson) {
        return service.save(lesson);
    }

    // 5) Delete lesson
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR')")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    // 6) Mark completed
    @PostMapping("/{lessonId}/complete")
    @PreAuthorize("hasRole('STUDENT')")
    public void markCompleted(@PathVariable Long lessonId, Principal principal) {

        User student = userRepo.findByEmail(principal.getName()).orElseThrow();
        Lesson lesson = service.getById(lessonId);

        service.markLessonCompleted(lesson, student);
    }


    // 7) Get progress
    @GetMapping("/progress/{courseId}")
    @PreAuthorize("hasRole('STUDENT')")
    public List<LessonProgress> getProgress(@PathVariable Long courseId, Principal principal) {
        User student = userRepo.findByEmail(principal.getName()).orElseThrow();
        return progressRepo.findByStudentAndLesson_Course_Id(student, courseId);
    }
}
