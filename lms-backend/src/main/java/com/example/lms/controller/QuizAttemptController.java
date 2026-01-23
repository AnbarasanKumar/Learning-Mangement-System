package com.example.lms.controller;

import com.example.lms.entity.QuizAttempt;
import com.example.lms.service.QuizAttemptService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/quiz-attempts")
@CrossOrigin("*")
public class QuizAttemptController {

    private final QuizAttemptService service;

    public QuizAttemptController(QuizAttemptService service) {
        this.service = service;
    }

    @PreAuthorize("hasRole('STUDENT')")
    @PostMapping
    public QuizAttempt submitQuiz(@RequestBody QuizAttempt attempt) {
        return service.submitQuiz(attempt);
    }

    @PreAuthorize("hasRole('STUDENT')")
    @GetMapping("/student/{studentId}/quiz/{quizId}")
    public QuizAttempt getResult(@PathVariable Long studentId,
                                 @PathVariable Long quizId) {
        return service.getResult(studentId, quizId);
    }
}
