package ru.lab4.ejb;

import jakarta.ejb.Stateless;

@Stateless
public class AreaCheckBean {
    public boolean checkHit(double x, double y, double r) {
        if (r <= 0) return false;

        // Согласно вашей картинке (примерная логика, подстройте под точный вариант)

        // 2-я четверть (Top-Left): Треугольник
        if (x <= 0 && y >= 0) return y <= x + r/2; // x + R/2 ? (зависит от картинки)

        // 3-я четверть (Bottom-Left): Круг
        if (x <= 0 && y <= 0) return (x*x + y*y) <= (r*r); // Или (r/2)^2

        // 4-я четверть (Bottom-Right): Прямоугольник
        if (x >= 0 && y <= 0) return x <= r && y >= -r;

        return false;
    }
}