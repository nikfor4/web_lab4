package ru.lab4.model;

import jakarta.persistence.*;
import lombok.Data;
import java.io.Serializable;
import java.time.LocalDateTime;

@Entity
@Table(name = "results")
@Data
public class Result implements Serializable {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private double x;
    private double y;
    private double r;
    private boolean hit;
    private LocalDateTime checkDate;
    private long executionTime;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}