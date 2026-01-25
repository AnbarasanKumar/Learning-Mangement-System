package com.example.lms.repository;

import com.example.lms.entity.*;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.*;

public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {

    List<QuizAttempt> findByStudentId(Long studentId);

    List<QuizAttempt> findByQuizId(Long quizId);

    QuizAttempt findByStudentIdAndQuizId(Long studentId, Long quizId);
    
    boolean existsByStudentAndQuiz(User student, Quiz quiz);
    
    Optional<QuizAttempt> findByStudentAndQuiz(User student, Quiz quiz);


}
