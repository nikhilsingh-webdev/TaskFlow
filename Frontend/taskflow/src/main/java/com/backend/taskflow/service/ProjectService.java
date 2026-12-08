package com.backend.taskflow.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.backend.taskflow.Entity.Project;
import com.backend.taskflow.Repository.ProjectRepository;
import com.backend.taskflow.dto.ProjectRequestDto;
import com.backend.taskflow.dto.ProjectResponseDto;

import lombok.RequiredArgsConstructor;

@Service 
@RequiredArgsConstructor 
public class ProjectService {

    @Autowired 
    private ProjectRepository projectRepo;

    public List<ProjectResponseDto> getAll() {

        return projectRepo.findAll().stream()
                .map(ProjectResponseDto::from)
                .toList();
    }

    public ProjectResponseDto create(ProjectRequestDto dto) {
        Project project = new Project();
        project.setProject_name(dto.project_name().trim());
        project.setClient_name(dto.clientName().trim());
        project.setDesc(dto.description() == null ? null : dto.description().trim());
        project.setDate(dto.date());

        return ProjectResponseDto.from(projectRepo.save(project));
    }
    
}