package org.example.lab4.repository;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.persistence.EntityManager;
import jakarta.persistence.NoResultException;
import jakarta.persistence.PersistenceContext;
import org.example.lab4.entity.UserEntity;

import java.util.Optional;

@ApplicationScoped
public class UserRepository {

    @PersistenceContext(unitName = "default")
    private EntityManager em;

    public void save(UserEntity user) {
        em.persist(user);
    }

    public Optional<UserEntity> findByUsername(String username) {
        try {
            UserEntity user = em.createQuery(
                            "SELECT u FROM UserEntity u WHERE u.username = :username", UserEntity.class)
                    .setParameter("username", username)
                    .getSingleResult();
            return Optional.of(user);
        } catch (NoResultException e) {
            return Optional.empty();
        }
    }
}