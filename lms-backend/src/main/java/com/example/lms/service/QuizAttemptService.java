package com.example.lms.service;

import com.example.lms.entity.QuizAttempt;
import com.example.lms.repository.QuizAttemptRepository;
import org.springframework.stereotype.Service;

import lombok.*;

@Service
@RequiredArgsConstructor
public class QuizAttemptService {

    private final QuizAttemptRepository repository;

    public QuizAttempt submitQuiz(QuizAttempt attempt) {

        QuizAttempt existing =
                repository.findByStudentIdAndQuizId(
                        attempt.getStudent().getId(),
                        attempt.getQuiz().getId()
                );

        if (existing != null) {
            throw new RuntimeException("Quiz already attempted");
        }

        return repository.save(attempt);
    }

    public QuizAttempt getResult(Long studentId, Long quizId) {
        return repository.findByStudentIdAndQuizId(studentId, quizId);
    }
}
