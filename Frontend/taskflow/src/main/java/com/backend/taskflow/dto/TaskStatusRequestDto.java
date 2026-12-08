package com.backend.taskflow.dto;

import com.backend.taskflow.Entity.TaskStatus;

import jakarta.validation.constraints.NotNull;

public record TaskStatusRequestDto(
    @NotNull (message = "Status Must required")
    TaskStatus status
) {
    
}
