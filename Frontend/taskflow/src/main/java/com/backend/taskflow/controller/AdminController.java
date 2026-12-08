package com.backend.taskflow.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.taskflow.Entity.Role;
import com.backend.taskflow.Entity.User;
import com.backend.taskflow.Repository.userRepository;
import com.backend.taskflow.dto.EmployerResponseDto;

@RestController 
@RequestMapping ("/api/admin")
public class AdminController {
    
    @Autowired 
    private userRepository userRepository;

    @GetMapping ("/employees")
    public List<EmployerResponseDto> getemployes(){
       List<User> users = userRepository.findByRoleAndEmailVerifiedTrueOrderByNameAsc(Role.EMPLOYEE);
       List<EmployerResponseDto> result = new ArrayList<>();

       for(User u : users){
        result.add(EmployerResponseDto.from(u));
       }
       return result;
    }

}
