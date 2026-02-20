package org.example.lab4.exceptions;

import jakarta.ejb.ApplicationException;

@ApplicationException(rollback = true)
public class AuthException extends RuntimeException {
    public AuthException(String message) {
        super(message);
    }
}