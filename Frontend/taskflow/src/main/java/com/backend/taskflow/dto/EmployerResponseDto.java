package com.backend.taskflow.dto;

import com.backend.taskflow.Entity.User;

public record EmployerResponseDto(Long id, String name, String email) {
    public static EmployerResponseDto from(User u){
        return new EmployerResponseDto(u.getId(), u.getName(), u.getEmail());
    }
}