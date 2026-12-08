package com.backend.taskflow.dto;

import java.time.LocalDate;

import com.backend.taskflow.Entity.Project;

public record ProjectResponseDto(
        Long id,
        String project_name,
        String clientName,
        String description,
        LocalDate date) {

                public static ProjectResponseDto from(Project p) {
                        return new ProjectResponseDto(p.getId(), p.getProject_name(), p.getClient_name(), p.getDesc(), p.getDate());
                }
}