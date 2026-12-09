package com.backend.taskflow.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.taskflow.dto.AuthResponseDto;
import com.backend.taskflow.dto.CompanyRegistrationDto;
import com.backend.taskflow.dto.EmployeeRegistrationDto;
import com.backend.taskflow.dto.LoginRequestDto;
import com.backend.taskflow.dto.MessageResponseDto;
import com.backend.taskflow.dto.ResendOtpRequestDto;
import com.backend.taskflow.dto.VerifyOtpRequestDto;
import com.backend.taskflow.service.AuthService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    @Autowired 
    private  AuthService authservice;

    @PostMapping("/register-company")
    public MessageResponseDto registerCompany(@Valid @RequestBody CompanyRegistrationDto dto) {
        return authservice.registerCompany(dto);
    }

    @PostMapping("/register-employee")
    public MessageResponseDto registerEmployee(@Valid @RequestBody EmployeeRegistrationDto dto) {
        return authservice.registerEmployee(dto);
    }

    @PostMapping("/verifyotp")
    public MessageResponseDto verify(@Valid @RequestBody VerifyOtpRequestDto dto) {
        return authservice.verifyEmail(dto);
    }

    @PostMapping("/resendotp")
    public MessageResponseDto resendotp(@Valid @RequestBody ResendOtpRequestDto dto) {
        return authservice.resendOtp(dto);
    }

    @PostMapping("/login")
    public AuthResponseDto loginuser(@Valid @RequestBody LoginRequestDto dto) {
        return authservice.login(dto);
    }
}
