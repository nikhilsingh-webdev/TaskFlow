package com.backend.taskflow.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ProjectRequestDto(
        @NotBlank(message = "Title zaroori hai") String project_name,
        @NotBlank(message = "Client name zaroori hai") String clientName,
        String description,
        @NotNull(message = "Deadline zaroori hai") LocalDate date) {
}