package com.example.lms.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.lms.entity.Enrollment;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    List<Enrollment> findByStudent_Email(String email);

    List<Enrollment> findByCourse_Instructor_Email(String email);

    boolean existsByStudent_EmailAndCourse_Id(String email, Long courseId);
}


