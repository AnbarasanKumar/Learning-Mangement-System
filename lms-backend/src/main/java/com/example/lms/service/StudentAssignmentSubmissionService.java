package com.example.lms.service;

import org.springframework.stereotype.Service;

import com.example.lms.repository.*;

import com.example.lms.entity.*;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StudentAssignmentSubmissionService {

    private final StudentAssignmentSubmissionRepository repo;
    private final AssignmentQuestionRepository questionRepo;

    public StudentAssignmentSubmission submitAnswer(
            Long studentId,
            Long questionId,
            String selectedOption
    ) {
        AssignmentQuestion q = questionRepo.findById(questionId)
                .orElseThrow();

        boolean correct = q.getCorrectOption()
                .equalsIgnoreCase(selectedOption);

        StudentAssignmentSubmission sub = new StudentAssignmentSubmission();
        sub.setStudentId(studentId);
        sub.setAssignment(q.getAssignment());
        sub.setQuestion(q);
        sub.setSelectedOption(selectedOption);
        sub.setCorrect(correct);
        sub.setObtainedMarks(correct ? q.getMarks() : 0);

        return repo.save(sub);
    }
}

