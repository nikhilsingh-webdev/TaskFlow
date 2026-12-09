package com.backend.taskflow.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.taskflow.dto.ProjectRequestDto;
import com.backend.taskflow.dto.ProjectResponseDto;
import com.backend.taskflow.service.ProjectService;

import jakarta.validation.Valid;

@RestController 
@RequestMapping ("/api/project")
public class ProjectController {
    
    @Autowired 
    private ProjectService projectService;

   @GetMapping ("/getproject")
   public List<ProjectResponseDto> getAll(Authentication auth){
      return projectService.getAll(auth.getName());
   }

   @PostMapping ("/newproject")
   public ProjectResponseDto create(@Valid @RequestBody ProjectRequestDto dto, Authentication auth) {
    return projectService.create(dto, auth.getName());
   }
}
