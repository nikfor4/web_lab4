package org.example.lab4.entity;


import jakarta.persistence.*;
import java.io.Serializable;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Entity
@Table(name = "points")
public class PointEntity implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Double x;

    @Column(nullable = false)
    private Double y;

    @Column(nullable = false)
    private Double r;

    @Column(nullable = false)
    private boolean result;

    @Column(nullable = false)
    private String executedAt;

    @Column(nullable = false)
    private Long executionTime;


    public PointEntity() {}

    public PointEntity(Double x, Double y, Double r, boolean result, String executedAt, Long executionTime) {
        this.x = x;
        this.y = y;
        this.r = r;
        this.result = result;
        this.executedAt = executedAt;
        this.executionTime = executionTime;
    }

    public Long getId() {
        return id;
    }
    public Double getX() {
        return x;
    }
    public Double getY() {
        return y;
    }
    public Double getR() {
        return r;
    }
    public boolean isResult() {
        return result;
    }
    public String getExecutedAt() {
        return executedAt;
    }
    public Long getExecutionTime() {
        return executionTime;
    }
}
