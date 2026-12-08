package com.backend.taskflow.dto;

public record AuthResponseDto(
        String token,
        String name,
        String email,
        String role) {
}