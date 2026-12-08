package com.backend.taskflow.dto;

import java.time.LocalDate;

import com.backend.taskflow.Entity.Task;
import com.backend.taskflow.Entity.TaskPriority;
import com.backend.taskflow.Entity.TaskStatus;

public record TaskResponseDto(
        Long id,
        String title,
        String description,
        Long projectId,
        String projectName,
        Long assigneeId,
        String assigneeName,
        TaskStatus status,
        TaskPriority priority,
        LocalDate workDate) {

    public static TaskResponseDto from(Task t) {
        return new TaskResponseDto(
                t.getId(),
                t.getTitle(),
                t.getDescription(),
                t.getProject().getId(),
                t.getProject().getProject_name(),
                t.getAssignee().getId(),
                t.getAssignee().getName(),
                t.getStatus(),
                t.getPriority(),
                t.getWorkDate());
    }
}