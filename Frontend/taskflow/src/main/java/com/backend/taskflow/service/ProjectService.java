package com.backend.taskflow.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.Project;
import com.backend.taskflow.Entity.User;
import com.backend.taskflow.Repository.ProjectRepository;
import com.backend.taskflow.Repository.userRepository;
import com.backend.taskflow.dto.ProjectRequestDto;
import com.backend.taskflow.dto.ProjectResponseDto;

import lombok.RequiredArgsConstructor;

@Service 
@RequiredArgsConstructor 
public class ProjectService {

    @Autowired 
    private ProjectRepository projectRepo;

    @Autowired
    private userRepository userRepo;

    // Sirf logged-in admin ki company ke projects
    public List<ProjectResponseDto> getAll(String email) {
        Company company = currentCompany(email);

        return projectRepo.findByCompanyOrderByIdDesc(company).stream()
                .map(ProjectResponseDto::from)
                .toList();
    }

    public ProjectResponseDto create(ProjectRequestDto dto, String email) {
        Company company = currentCompany(email);

        Project project = new Project();
        project.setProject_name(dto.project_name().trim());
        project.setClient_name(dto.clientName().trim());
        project.setDesc(dto.description() == null ? null : dto.description().trim());
        project.setDate(dto.date());
        project.setCompany(company);

        return ProjectResponseDto.from(projectRepo.save(project));
    }

    // Logged-in user ki company nikalo (data isolation ke liye)
    private Company currentCompany(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User nahi mila"));
        if (user.getCompany() == null) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Company set nahi hai");
        }
        return user.getCompany();
    }
    
}
