package com.example.lms.dto;

import lombok.Data;

@Data
public class QuizScoreResponseDTO {

    private Long quizId;
    private String quizTitle;
    private int score;
    private int totalMarks;
}
