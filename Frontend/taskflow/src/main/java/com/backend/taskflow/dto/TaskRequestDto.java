package com.backend.taskflow.dto;

import java.time.LocalDate;

import com.backend.taskflow.Entity.TaskPriority;
import com.backend.taskflow.Entity.TaskStatus;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record TaskRequestDto(
    @NotBlank (message = "Task Must be filled")
 String title,
 String description,
 @NotNull (message = "Project Must be Selected")
 Long project,
 Long assignee,
 
 TaskStatus status,
 TaskPriority priority,

 @NotNull (message = "Date must required") LocalDate workDate
) {
    
}
