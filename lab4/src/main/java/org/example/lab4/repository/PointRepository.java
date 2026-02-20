package org.example.lab4.repository;



import jakarta.ejb.Stateless;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.example.lab4.entity.PointEntity;

import java.util.List;

@Stateless
public class PointRepository {

    @PersistenceContext(unitName = "default")
    private EntityManager em;

    public void save(PointEntity point) {
        em.persist(point);
    }

    public List<PointEntity> getAllPoints() {
        return em.createQuery("SELECT p FROM PointEntity p ORDER BY p.id DESC", PointEntity.class)
                .getResultList();
    }
}
