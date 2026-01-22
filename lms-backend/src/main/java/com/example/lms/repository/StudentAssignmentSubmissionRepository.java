package com.example.lms.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.lms.entity.*;

import java.util.*;

public interface StudentAssignmentSubmissionRepository extends JpaRepository<StudentAssignmentSubmission, Long> {

List<StudentAssignmentSubmission> findByStudentIdAndAssignment_Id(Long studentId, Long assignmentId);

}
