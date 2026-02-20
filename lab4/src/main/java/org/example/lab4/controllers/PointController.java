package org.example.lab4.controllers;


import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.HttpHeaders;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.example.lab4.dto.MessageResponse;
import org.example.lab4.dto.PointDTO;
import org.example.lab4.entity.PointEntity;
import org.example.lab4.repository.PointRepository;
import org.example.lab4.services.AreaCheckService;
import org.example.lab4.utils.JwtUtils;

import java.util.List;

@Path("/points")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class PointController {

    @Inject
    private AreaCheckService areaCheckService;

    @Inject
    private PointRepository pointRepository;


    @POST
    public Response addPoint(
            @HeaderParam(HttpHeaders.AUTHORIZATION) String authHeader,
            PointDTO dto
    ) {
        if (!isTokenValid(authHeader)) {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(new MessageResponse("Неавторизованный доступ"))
                    .build();
        }

        try {

            if (dto.getX() == null || dto.getY() == null || dto.getR() == null) {
                return Response.status(Response.Status.BAD_REQUEST)
                        .entity(new MessageResponse("Неверные данные координат"))
                        .build();
            }
            if (dto.getR() <= 0) {
                return Response.status(Response.Status.BAD_REQUEST)
                        .entity(new MessageResponse("Радиус должен быть положительным"))
                        .build();
            }


            PointEntity point = areaCheckService.processPoint(dto.getX(), dto.getY(), dto.getR());


            return Response.ok(point).build();

        } catch (Exception e) {
            e.printStackTrace();
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                    .entity(new MessageResponse("Ошибка сервера при обработке точки"))
                    .build();
        }
    }

    @GET
    public Response getPoints(@HeaderParam(HttpHeaders.AUTHORIZATION) String authHeader) {
        if (!isTokenValid(authHeader)) {
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(new MessageResponse("Неавторизованный доступ"))
                    .build();
        }

        try {
            List<PointEntity> points = pointRepository.getAllPoints();
            return Response.ok(points).build();
        } catch (Exception e) {
            e.printStackTrace();
            return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                    .entity(new MessageResponse("Не удалось загрузить историю"))
                    .build();
        }
    }

    private boolean isTokenValid(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return false;
        }
        String token = authHeader.substring(7);
        try {
            JwtUtils.Validate(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}