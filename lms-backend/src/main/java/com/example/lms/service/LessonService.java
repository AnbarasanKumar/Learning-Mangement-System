package com.example.lms.service;

import org.springframework.stereotype.Service;

import com.example.lms.repository.*;
import com.example.lms.entity.*;
import org.springframework.transaction.annotation.Transactional;


import lombok.RequiredArgsConstructor;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LessonService {

    private final LessonRepository repository;
    private final LessonProgressRepository progressRepo;
    private final EnrollmentRepository enrollmentRepo;

    public List<Lesson> getByCourse(Long courseId) {
        return repository.findByCourseId(courseId);
    }

    public Lesson save(Lesson lesson) {

        Integer maxOrder = repository
                .findMaxLessonOrderByCourseId(lesson.getCourse().getId());

        lesson.setLessonOrder(maxOrder == null ? 1 : maxOrder + 1);

        return repository.save(lesson);
    }


    public Lesson update(Long id, Lesson lesson) {
        Lesson existing = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));

        existing.setTitle(lesson.getTitle());
        existing.setContent(lesson.getContent());
        existing.setVideoUrl(lesson.getVideoUrl());

        return repository.save(existing);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public Lesson getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));
    }
    
    @Transactional
    public void markLessonCompleted(Lesson lesson, User student) {

        // 1️⃣ Save lesson progress
        LessonProgress progress = progressRepo
                .findByStudentAndLesson(student, lesson)
                .orElse(new LessonProgress());

        progress.setStudent(student);
        progress.setLesson(lesson);
        progress.setCompleted(true);

        progressRepo.save(progress);

        // 2️⃣ Calculate progress %
        long totalLessons = repository.countByCourse_Id(lesson.getCourse().getId());
        long completedLessons = progressRepo
                .countByStudentAndLesson_Course_IdAndCompletedTrue(
                        student,
                        lesson.getCourse().getId()
                );

        int percent = (int) ((completedLessons * 100) / totalLessons);

        // 3️⃣ Update enrollment
        Enrollment enrollment = enrollmentRepo
                .findByStudentAndCourse_Id(student, lesson.getCourse().getId())
                .orElseThrow();

        enrollment.setProgress(percent);
        enrollmentRepo.save(enrollment);
    }
    
}
