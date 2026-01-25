package com.example.lms.controller;

import com.example.lms.dto.QuizScoreResponseDTO;
import com.example.lms.entity.*;
import com.example.lms.repository.*;
import com.example.lms.security.CustomUserDetails;
import com.example.lms.service.*;

import lombok.RequiredArgsConstructor;

import org.modelmapper.ModelMapper;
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
    private final QuizAttemptRepository attemptRepository;
    private final ModelMapper modelMapper;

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
        return quizService.getQuizByLesson(lessonId);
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
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {
        Quiz quiz = quizRepository.findById(quizId).orElseThrow();
        return quizService.submitQuiz(
                userDetails.getUser(),
                quiz,
                score
        );
    }

    /* ===== POPUP SCORE API (WITH MODEL MAPPER) ===== */

    @PreAuthorize("hasRole('STUDENT')")
    @GetMapping("/{quizId}/my-score")
    public QuizScoreResponseDTO getMyScore(
            @PathVariable Long quizId,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {
        Quiz quiz = quizRepository.findById(quizId).orElseThrow();

        QuizAttempt attempt = attemptRepository
                .findByStudentAndQuiz(userDetails.getUser(), quiz)
                .orElseThrow(() -> new RuntimeException("Quiz not attempted"));

        QuizScoreResponseDTO dto = modelMapper.map(
                attempt, QuizScoreResponseDTO.class
        );

        dto.setQuizId(quiz.getId());
        dto.setQuizTitle(quiz.getTitle());
        dto.setTotalMarks(quiz.getTotalMarks());

        // ✅ Console log (as you asked earlier)
        System.out.println("Quiz Score: " + dto.getScore());

        return dto;
    }
}
