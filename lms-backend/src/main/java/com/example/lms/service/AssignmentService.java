package com.example.lms.service;

import org.springframework.stereotype.Service;

import com.example.lms.repository.*;

import java.util.*;
import com.example.lms.entity.*;

import lombok.RequiredArgsConstructor;
@Service
@RequiredArgsConstructor
public class AssignmentService {

    private final AssignmentRepository repository;

    public Assignment save(Assignment assignment) {
        return repository.save(assignment);
    }

    public List<Assignment> getByCourse(Long courseId) {
        return repository.findByCourseId(courseId);
    }
}
