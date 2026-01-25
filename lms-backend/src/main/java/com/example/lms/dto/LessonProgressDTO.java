package com.example.lms.dto;

import lombok.Data;

@Data
public class LessonProgressDTO {
    private Long lessonId;
    private boolean completed;
}
