package com.example.lms.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.example.lms.dto.CourseDTO;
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
    private final ModelMapper modelMapper;

    // Convert entity to DTO
    private CourseDTO toDto(Course course) {
        CourseDTO dto = modelMapper.map(course, CourseDTO.class);
        dto.setInstructorId(course.getInstructor().getId());
        dto.setInstructorName(course.getInstructor().getName());
        return dto;
    }

    // Get list of my courses
    public List<CourseDTO> getMyCourses(String email) {
        User instructor = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));

        return courseRepo.findByInstructor(instructor)
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // Save course
    public CourseDTO save(CourseDTO courseDTO, String email) {
        User instructor = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Instructor not found"));

        Course course = modelMapper.map(courseDTO, Course.class);
        course.setInstructor(instructor);
        course.setApproved(false);

        Course saved = courseRepo.save(course);
        return toDto(saved);
    }

    // Approved courses
    public List<CourseDTO> getApprovedCourses() {
        return courseRepo.findByApprovedTrue()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // Get all courses (Admin)
    public List<CourseDTO> getAll() {
        return courseRepo.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    // Approve course
    public void approveCourse(Long id) {
        Course course = courseRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        course.setApproved(true);
        courseRepo.save(course);
    }
}
