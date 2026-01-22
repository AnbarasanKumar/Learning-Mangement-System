package com.example.lms.repository;

import java.util.*;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.lms.entity.Lesson;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
	
	long countByCourse_Id(Long courseId);
	
    List<Lesson> findByCourseId(Long courseId);
    

}

