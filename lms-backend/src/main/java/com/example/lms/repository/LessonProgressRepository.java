package com.example.lms.repository;

import java.util.*;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.lms.entity.*;


public interface LessonProgressRepository extends JpaRepository<LessonProgress, Long> 
{

		Optional<LessonProgress> findByStudentAndLesson(User student, Lesson lesson);

		List<LessonProgress> findByStudentAndLesson_Course_Id(User student, Long courseId);
		
		long countByStudentAndLesson_Course_IdAndCompletedTrue(User student, Long courseId);
		
		boolean existsByStudentAndLessonAndCompletedTrue(User student, Lesson lesson);

}
