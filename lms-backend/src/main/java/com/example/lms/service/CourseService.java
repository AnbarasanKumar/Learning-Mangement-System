package com.example.lms.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.lms.entity.Course;
import com.example.lms.entity.User;
import com.example.lms.repository.CourseRepository;
import com.example.lms.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepo;
    private final UserRepository userRepo;

    public List<Course> getMyCourses(String email) {
        User instructor = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));

        return courseRepo.findByInstructor(instructor);
    }

    public Course save(Course course, String email) {
        User instructor = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));

        course.setInstructor(instructor);
        course.setApproved(false);

        return courseRepo.save(course);
    }

    public List<Course> getApprovedCourses() {
        return courseRepo.findByApprovedTrue();
    }

    public List<Course> getAll() {
        return courseRepo.findAll();
    }

    public void approveCourse(Long id) {
        Course course = courseRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        course.setApproved(true);
        courseRepo.save(course);
    }
}
