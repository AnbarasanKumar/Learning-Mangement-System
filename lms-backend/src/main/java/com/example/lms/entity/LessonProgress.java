package com.example.lms.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class LessonProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User student;

    @ManyToOne
    private Lesson lesson;

    private boolean completed;
}

