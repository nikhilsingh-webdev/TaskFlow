package com.backend.taskflow.controller;

import com.backend.taskflow.dto.TaskStatusRequestDto;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.RestController;

import com.backend.taskflow.dto.TaskRequestDto;
import com.backend.taskflow.dto.TaskResponseDto;
import com.backend.taskflow.service.TaskService;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;


@RestController 
public class TaskController {
    
    @Autowired 
    private TaskService taskService;

    @GetMapping("/getTask")
    public List<TaskResponseDto> getAllTask(){
        return taskService.getAllTask();
    }

    @GetMapping ("/getmytask")
    public List<TaskResponseDto> getmytask(Authentication auth){
         return taskService.getMyTask(auth.getName());
    }
    
    @PostMapping ("/addTask")
    public TaskResponseDto addtask(@Valid @RequestBody TaskRequestDto dto){
        return taskService.addTask(dto);
    }

    @DeleteMapping ("/tasks/{id}")
    public void deletetask(@PathVariable Long id){
        taskService.deleteTask(id);
    }

    @PutMapping ("/edittask/{id}")
    public TaskResponseDto updateTask(@PathVariable Long id, @Valid  @RequestBody TaskRequestDto dto){
        return taskService.updateTask(id, dto);
    } 

    @PatchMapping ("/tasks/{id}/status")
    public TaskResponseDto updateStatus(@PathVariable  Long id, @Valid  @RequestBody TaskStatusRequestDto dto, Authentication auth ){
        return taskService.updateStatus(id, auth.getName(), dto.status());
    }
}
