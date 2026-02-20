package org.example.lab4.services;

import jakarta.ejb.Stateless;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import org.example.lab4.dto.UserDTO;
import org.example.lab4.entity.UserEntity;
import org.example.lab4.exceptions.AuthException;
import org.example.lab4.exceptions.ValidationException;
import org.example.lab4.repository.UserRepository;
import org.example.lab4.utils.JwtUtils;
import org.example.lab4.utils.PasswordUtils;

@Stateless
public class AuthService {

    @Inject
    private UserRepository userRepository;

    @Transactional
    public void register(UserDTO dto) throws Exception {
        if (userRepository.findByUsername(dto.getUsername()).isPresent()) {
            throw new ValidationException("Пользователь уже существует");
        }

        String hashedPassword = PasswordUtils.hashPassword(dto.getPassword());
        UserEntity newUser = new UserEntity(dto.getUsername(), hashedPassword);
        userRepository.save(newUser);
    }


    public String login(UserDTO dto) throws Exception {
        UserEntity user = userRepository.findByUsername(dto.getUsername())
                .orElseThrow(() -> new AuthException("Неверный логин или пароль"));

        if (!PasswordUtils.checkPassword(dto.getPassword(), user.getPasswordHash())) {
            throw new AuthException("Неверный логин или пароль");
        }

        return JwtUtils.generateToken(user.getUsername());
    }
}