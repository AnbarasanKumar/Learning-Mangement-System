package com.example.lms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.lms.entity.AssignmentQuestion;
import com.example.lms.repository.AssignmentQuestionRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AssignmentQuestionService {

    private final AssignmentQuestionRepository repository;

    public AssignmentQuestion save(AssignmentQuestion q) {
        return repository.save(q);
    }

    public List<AssignmentQuestion> getByAssignment(Long assignmentId) {
        return repository.findByAssignment_Id(assignmentId);
    }
}
