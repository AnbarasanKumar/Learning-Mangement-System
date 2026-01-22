package com.example.lms.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.lms.entity.*;

public interface AssignmentQuestionRepository extends JpaRepository<AssignmentQuestion, Long> {

List<AssignmentQuestion> findByAssignment_Id(Long assignmentId);
}

