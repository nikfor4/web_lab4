package org.example.lab4.services;


import jakarta.ejb.Stateless;
import jakarta.inject.Inject;
import org.example.lab4.entity.PointEntity;
import org.example.lab4.repository.PointRepository;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Stateless
public class AreaCheckService {

    @Inject
    private PointRepository pointRepository;

    public PointEntity processPoint(Double x, Double y, Double r) {

        long startTime = System.nanoTime();

        boolean isHit = checkArea(x, y, r);


        long endTime = System.nanoTime();
        long executionTime = endTime - startTime;

        String currentTime = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("HH:mm:ss dd.MM.yyyy"));

        PointEntity point = new PointEntity(x, y, r, isHit, currentTime, executionTime);

        pointRepository.save(point);

        return point;
    }

    private boolean checkArea(Double x, Double y, Double r) {
        if (r <= 0) return false;

        if (x <= 0 && y >= 0) {
            return y <= x + (r / 2.0);
        }


        if (x <= 0 && y <= 0) {
            return (x * x + y * y) <= (r * r);
        }

        if (x >= 0 && y <= 0) {
            return x <= r && y >= -(r / 2.0);
        }
        return false;
    }
}
