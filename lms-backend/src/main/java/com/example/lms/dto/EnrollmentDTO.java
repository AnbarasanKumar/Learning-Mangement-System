package com.example.lms.dto;

import lombok.Data;

@Data
public class EnrollmentDTO {
    private Long id;
    private Long studentId;
    private String studentName;
    private Long courseId;
    private String courseTitle;
    private int progress;
}
