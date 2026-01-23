package com.example.lms.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "quizzes")
public class Quiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private int totalMarks;

    @OneToOne
    @JoinColumn(name = "lesson_id")
    private Lesson lesson;

}

