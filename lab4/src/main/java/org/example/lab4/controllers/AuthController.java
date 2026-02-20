package org.example.lab4.controllers;

import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.example.lab4.dto.MessageResponse;
import org.example.lab4.dto.TokenResponse;
import org.example.lab4.dto.UserDTO;
import org.example.lab4.exceptions.AuthException;
import org.example.lab4.exceptions.ValidationException;
import org.example.lab4.services.AuthService;

@Path("/auth")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class AuthController {

    @Inject
    private AuthService authService;

    @POST
    @Path("/register")
    public Response register(UserDTO userData) {
        try {
            authService.register(userData);

            return Response.ok(new MessageResponse("Успешная регистрация")).build();
        } catch (ValidationException e) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(new MessageResponse(e.getMessage()))
                    .build();
        } catch (Exception e) {
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                    .entity(new MessageResponse("Возникла непредвиденная ошибка"))
                    .build();
        }
    }

    @POST
    @Path("/login")
    public Response login(UserDTO userData) {
        try {
            String token = authService.login(userData);

            return Response.ok(new TokenResponse(token)).build();
        } catch (AuthException e) {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(new MessageResponse(e.getMessage()))
                    .build();
        } catch (Exception e) {
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                    .entity(new MessageResponse("Возникла непредвиденная ошибка"))
                    .build();
        }
    }
}