package com.example.lms.repository;

import java.util.*;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.lms.entity.*;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    List<Enrollment> findByStudent_Email(String email);

    List<Enrollment> findByCourse_Instructor_Email(String email);

    boolean existsByStudent_EmailAndCourse_Id(String email, Long courseId);
    
    Optional<Enrollment> findByStudentAndCourse_Id(User student, Long courseId);
}


