package com.example.lms.dto;

import lombok.Data;

@Data
public class LessonDTO {
    private Long id;
    private String title;
    private String content;
    private String videoUrl;
    private Integer lessonOrder;
    private Long courseId;
}
