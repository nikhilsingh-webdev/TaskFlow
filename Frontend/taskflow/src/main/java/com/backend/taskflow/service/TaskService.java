package com.backend.taskflow.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.Project;
import com.backend.taskflow.Entity.Role;
import com.backend.taskflow.Entity.Task;
import com.backend.taskflow.Entity.TaskStatus;
import com.backend.taskflow.Entity.User;
import com.backend.taskflow.Repository.ProjectRepository;
import com.backend.taskflow.Repository.TaskRepository;
import com.backend.taskflow.Repository.userRepository;
import com.backend.taskflow.dto.TaskRequestDto;
import com.backend.taskflow.dto.TaskResponseDto;

@Service 
public class TaskService {
    
    @Autowired 
    private TaskRepository taskRepository;

    @Autowired 
    private ProjectRepository projectRepository;

    @Autowired 
    private userRepository userRepository;

    public TaskResponseDto addTask(TaskRequestDto dto, String email){
        Company company = currentCompany(email);

        // Project same company ka hona chahiye
        Project project = projectRepository.findByIdAndCompany(dto.project(), company).orElse(null);
        if(project == null){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Project is not exist");
        }

        User employee = userRepository.findById(dto.assignee()).orElse(null);
        if(employee == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User Not Exist");
        }

        if(employee.getRole() != Role.EMPLOYEE){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Task is for only Employee");
        }

        // Employee bhi same company ka hona chahiye
        if(employee.getCompany() == null || !employee.getCompany().getId().equals(company.getId())){
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Employee dusri company ka hai");
        }

        Task task = new Task();
        task.setTitle(dto.title().trim());
        task.setDescription(dto.description().trim());
        task.setProject(project);
        task.setAssignee(employee);
        task.setWorkDate(dto.workDate());
        task.setCompany(company);
        if(dto.priority() != null){
            task.setPriority(dto.priority());
        }
        if(dto.status() != null){
            task.setStatus(dto.status());
        }

        Task saved = taskRepository.save(task);
        return TaskResponseDto.from(saved);
        
    } 

    public List<TaskResponseDto> getAllTask(String email){
        Company company = currentCompany(email);
        List<Task> task = taskRepository.findByCompanyOrderByWorkDateDescIdDesc(company);
        List<TaskResponseDto> result = new ArrayList<>();
        for(Task t : task){
             result.add(TaskResponseDto.from(t));
        }
        return result;
    }

    public List<TaskResponseDto> getMyTask(String email){
        List<Task> task = taskRepository.findByAssigneeEmailOrderByWorkDateDescIdDesc(email);
        List <TaskResponseDto> result = new ArrayList<>();

        for(Task t : task){
            result.add(TaskResponseDto.from(t));
        }
        return result;
    }

     public TaskResponseDto updateTask(Long id, TaskRequestDto dto, String email) {
        Company company = currentCompany(email);

        Task task = taskRepository.findByIdAndCompany(id, company).orElse(null);
        if (task == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Task nahi mila");
        }

        Project project = projectRepository.findByIdAndCompany(dto.project(), company).orElse(null);
        if (project == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Project nahi mila");
        }

        User employee = userRepository.findById(dto.assignee()).orElse(null);
        if (employee == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Employee nahi mila");
        }
        if (employee.getRole() != Role.EMPLOYEE) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Task sirf employee ko assign ho sakta hai");
        }
        if (employee.getCompany() == null || !employee.getCompany().getId().equals(company.getId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Employee dusri company ka hai");
        }

        task.setTitle(dto.title().trim());
        task.setDescription(dto.description());
        task.setProject(project);
        task.setAssignee(employee);
        task.setWorkDate(dto.workDate());
        if (dto.priority() != null) {
            task.setPriority(dto.priority());
        }
        if (dto.status() != null) {
            task.setStatus(dto.status());
        }

        Task saved = taskRepository.save(task);
        return TaskResponseDto.from(saved);
    }

    public void deleteTask(Long id, String email){
        Company company = currentCompany(email);

        Task task = taskRepository.findByIdAndCompany(id, company).orElse(null);
        if(task == null){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Task is not found");
        }
        taskRepository.delete(task);
    }

    public TaskResponseDto updateStatus(Long id, String email, TaskStatus status){
        
        Task task = taskRepository.findById(id).orElse(null);
        if(task == null){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Task is not Found");
        }

        if(!task.getAssignee().getEmail().equalsIgnoreCase(email)){
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "This task is not assign to you");
        }

        task.setStatus(status);
        Task save = taskRepository.save(task);
        return TaskResponseDto.from(save);

    }

    // Logged-in user ki company nikalo (data isolation ke liye)
    private Company currentCompany(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User nahi mila"));
        if (user.getCompany() == null) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Company set nahi hai");
        }
        return user.getCompany();
    }
 
}
