package com.example.lms.service;

import com.example.lms.entity.*;
import com.example.lms.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuizQuestionRepository questionRepository;
    private final QuizAttemptRepository attemptRepository;

    public Quiz createQuiz(Quiz quiz) {
        return quizRepository.save(quiz);
    }

    public Quiz getQuizByLesson(Long lessonId) {
        return quizRepository.findByLessonId(lessonId);
    }

    public QuizQuestion addQuestion(QuizQuestion question) {
        return questionRepository.save(question);
    }

    public List<QuizQuestion> getQuestions(Long quizId) {
        return questionRepository.findByQuizId(quizId);
    }

    public QuizAttempt submitQuiz(User student, Quiz quiz, int score) {

        if (attemptRepository.existsByStudentAndQuiz(student, quiz)) {
            throw new RuntimeException("Quiz already attempted");
        }

        QuizAttempt attempt = new QuizAttempt();
        attempt.setStudent(student);
        attempt.setQuiz(quiz);
        attempt.setScore(score);

        return attemptRepository.save(attempt);
    }

    public List<QuizAttempt> getAttemptsByQuiz(Long quizId) {
        return attemptRepository.findByQuizId(quizId);
    }
}

