package com.backend.taskflow.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.Role;
import com.backend.taskflow.Entity.User;
import com.backend.taskflow.Repository.userRepository;
import com.backend.taskflow.dto.CompanyInfoDto;
import com.backend.taskflow.dto.EmployerResponseDto;

@RestController 
@RequestMapping ("/api/admin")
public class AdminController {
    
    @Autowired 
    private userRepository userRepository;

    // Sirf logged-in admin ki company ke employees
    @GetMapping ("/employees")
    public List<EmployerResponseDto> getemployes(Authentication auth){
       User admin = userRepository.findByEmail(auth.getName())
               .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User nahi mila"));

       Company company = admin.getCompany();
       if (company == null) {
           throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Company set nahi hai");
       }

       List<User> users = userRepository.findByCompanyAndRoleAndEmailVerifiedTrueOrderByNameAsc(company, Role.EMPLOYEE);
       List<EmployerResponseDto> result = new ArrayList<>();

       for(User u : users){
        result.add(EmployerResponseDto.from(u));
       }
       return result;
    }

    // Logged-in company admin ki apni company (name + code) — team ko code share karne ke liye
    @GetMapping ("/company")
    public CompanyInfoDto getCompany(Authentication auth){
       User admin = userRepository.findByEmail(auth.getName())
               .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User nahi mila"));

       Company company = admin.getCompany();
       if (company == null) {
           throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Company set nahi hai");
       }
       return CompanyInfoDto.from(company);
    }

}
