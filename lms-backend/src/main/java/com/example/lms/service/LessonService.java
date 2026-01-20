package com.example.lms.service;

import org.springframework.stereotype.Service;

import com.example.lms.repository.*;

import java.util.*;
import com.example.lms.entity.*;

import lombok.RequiredArgsConstructor;
@Service
@RequiredArgsConstructor
public class LessonService {

    private final LessonRepository repository;

    public List<Lesson> getByCourse(Long courseId) {
        return repository.findByCourseId(courseId);
    }

    public Lesson save(Lesson lesson) {
        return repository.save(lesson);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
