package com.example.lms.service;

import com.example.lms.dto.LessonDTO;
import com.example.lms.dto.LessonProgressDTO;
import com.example.lms.entity.*;
import com.example.lms.repository.*;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LessonService {

    private final LessonRepository lessonRepo;
    private final LessonProgressRepository progressRepo;
    private final EnrollmentRepository enrollmentRepo;
    private final ModelMapper mapper;

    /* ===================== MAPPERS ===================== */
    private LessonDTO toDto(Lesson lesson) {
        LessonDTO dto = mapper.map(lesson, LessonDTO.class);
        dto.setCourseId(lesson.getCourse().getId());
        return dto;
    }

    /* ===================== SERVICES ===================== */

    public List<LessonDTO> getByCourse(Long courseId) {
        return lessonRepo.findByCourseId(courseId)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public LessonDTO getById(Long id) {
        return toDto(
                lessonRepo.findById(id)
                        .orElseThrow(() -> new RuntimeException("Lesson not found"))
        );
    }

    public LessonDTO save(Lesson lesson) {
        Integer maxOrder =
                lessonRepo.findMaxLessonOrderByCourseId(lesson.getCourse().getId());

        lesson.setLessonOrder(maxOrder == null ? 1 : maxOrder + 1);
        return toDto(lessonRepo.save(lesson));
    }

    public LessonDTO update(Long id, Lesson lesson) {
        Lesson existing = lessonRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));

        existing.setTitle(lesson.getTitle());
        existing.setContent(lesson.getContent());
        existing.setVideoUrl(lesson.getVideoUrl());

        return toDto(lessonRepo.save(existing));
    }

    public void delete(Long id) {
        lessonRepo.deleteById(id);
    }

    /* ===================== PROGRESS ===================== */

    @Transactional
    public void markLessonCompleted(Lesson lesson, User student) {

        LessonProgress progress = progressRepo
                .findByStudentAndLesson(student, lesson)
                .orElse(new LessonProgress());

        progress.setStudent(student);
        progress.setLesson(lesson);
        progress.setCompleted(true);
        progressRepo.save(progress);

        long total = lessonRepo.countByCourse_Id(lesson.getCourse().getId());
        long completed = progressRepo
                .countByStudentAndLesson_Course_IdAndCompletedTrue(
                        student, lesson.getCourse().getId());

        int percent = (int) ((completed * 100) / total);

        Enrollment enrollment = enrollmentRepo
                .findByStudentAndCourse_Id(student, lesson.getCourse().getId())
                .orElseThrow();

        enrollment.setProgress(percent);
        enrollmentRepo.save(enrollment);
    }

    public List<LessonProgressDTO> getProgress(User student, Long courseId) {
        return progressRepo.findByStudentAndLesson_Course_Id(student, courseId)
                .stream()
                .map(p -> {
                    LessonProgressDTO dto = new LessonProgressDTO();
                    dto.setLessonId(p.getLesson().getId());
                    dto.setCompleted(p.isCompleted());
                    return dto;
                })
                .collect(Collectors.toList());
    }
}
