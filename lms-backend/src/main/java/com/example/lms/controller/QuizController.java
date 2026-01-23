package com.example.lms.controller;

import com.example.lms.entity.*;
import com.example.lms.repository.*;
import com.example.lms.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quizzes")
@RequiredArgsConstructor
@CrossOrigin("*")
public class QuizController {

    private final QuizService quizService;
    private final QuizRepository quizRepository;

    /* ================= INSTRUCTOR ================= */

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @PostMapping
    public Quiz createQuiz(@RequestBody Quiz quiz) {
        return quizService.createQuiz(quiz);
    }

    @PreAuthorize("hasRole('INSTRUCTOR')")
    @PostMapping("/{quizId}/questions")
    public QuizQuestion addQuestion(
            @PathVariable Long quizId,
            @RequestBody QuizQuestion question
    ) {
        Quiz quiz = quizRepository.findById(quizId).orElseThrow();
        question.setQuiz(quiz);
        return quizService.addQuestion(question);
    }

    /* ================= STUDENT ================= */

    @PreAuthorize("hasRole('STUDENT')")
    @GetMapping("/lesson/{lessonId}")
    public Quiz getQuiz(@PathVariable Long lessonId) {
        Quiz quiz = quizService.getQuizByLesson(lessonId);
        if (quiz == null) {
            throw new RuntimeException("Quiz not available");
        }
        return quiz;
    }

    @PreAuthorize("hasRole('STUDENT')")
    @GetMapping("/{quizId}/questions")
    public List<QuizQuestion> getQuestions(@PathVariable Long quizId) {
        return quizService.getQuestions(quizId);
    }

    @PreAuthorize("hasRole('STUDENT')")
    @PostMapping("/{quizId}/submit")
    public QuizAttempt submitQuiz(
            @PathVariable Long quizId,
            @RequestParam int score,
            @AuthenticationPrincipal User student
    ) {
        Quiz quiz = quizRepository.findById(quizId).orElseThrow();
        return quizService.submitQuiz(student, quiz, score);
    }
}
