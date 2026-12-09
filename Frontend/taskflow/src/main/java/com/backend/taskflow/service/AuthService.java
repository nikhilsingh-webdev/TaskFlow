package com.backend.taskflow.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.Role;
import com.backend.taskflow.Entity.User;
import com.backend.taskflow.Repository.CompanyRepository;
import com.backend.taskflow.Repository.userRepository;
import com.backend.taskflow.config.JwtUtil;
import com.backend.taskflow.dto.AuthResponseDto;
import com.backend.taskflow.dto.CompanyRegistrationDto;
import com.backend.taskflow.dto.EmployeeRegistrationDto;
import com.backend.taskflow.dto.LoginRequestDto;
import com.backend.taskflow.dto.MessageResponseDto;
import com.backend.taskflow.dto.ResendOtpRequestDto;
import com.backend.taskflow.dto.VerifyOtpRequestDto;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final userRepository userRepo;
    private final CompanyRepository companyRepo;
    private final CompanyService companyService;
    private final PasswordEncoder passwordEncoder;
    private final OtpService otpService;
    private final JwtUtil jwtUtil;

    // Company registration: company banao aur is user ko us company ka ADMIN banao.
    // Role kabhi request se nahi lete — yahan backend khud decide karta hai.
    public MessageResponseDto registerCompany(CompanyRegistrationDto req) {
        String email = req.email().trim().toLowerCase();

        User user = userRepo.findByEmail(email).orElse(null);
        if (user != null && Boolean.TRUE.equals(user.getEmailVerified())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ye email pehle se registered hai");
        }
        if (user == null) {
            user = new User();
            user.setEmail(email);
        }

        Company company = companyService.createCompany(req.companyName());

        user.setName(req.ownerName().trim());
        user.setPassword(passwordEncoder.encode(req.password()));
        user.setRole(Role.ADMIN); // company admin
        user.setCompany(company);
        user.setEmailVerified(false);
        userRepo.save(user);

        otpService.sendOtp(email);
        return new MessageResponseDto("OTP aapke email par bhej diya gaya hai");
    }

    // Employee registration: companyCode se company dhundo, is user ko us company ka EMPLOYEE banao.
    public MessageResponseDto registerEmployee(EmployeeRegistrationDto req) {
        String email = req.email().trim().toLowerCase();

        Company company = companyRepo.findByCompanyCode(req.companyCode().trim().toUpperCase())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Company code galat hai"));

        User user = userRepo.findByEmail(email).orElse(null);
        if (user != null && Boolean.TRUE.equals(user.getEmailVerified())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ye email pehle se registered hai");
        }
        if (user == null) {
            user = new User();
            user.setEmail(email);
        }

        user.setName(req.name().trim());
        user.setPassword(passwordEncoder.encode(req.password()));
        user.setRole(Role.EMPLOYEE);
        user.setCompany(company);
        user.setEmailVerified(false);
        userRepo.save(user);

        otpService.sendOtp(email);
        return new MessageResponseDto("OTP aapke email par bhej diya gaya hai");
    }

    public MessageResponseDto verifyEmail(VerifyOtpRequestDto req) {
        String email = req.email().trim().toLowerCase();
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid request"));

        otpService.verifyOtp(email, req.otp());

        user.setEmailVerified(true);
        userRepo.save(user);
        return new MessageResponseDto("Email verify ho gaya, ab login karo");
    }

    public MessageResponseDto resendOtp(ResendOtpRequestDto req) {
        String email = req.email().trim().toLowerCase();
        userRepo.findByEmail(email).ifPresent(user -> {
            if (!Boolean.TRUE.equals(user.getEmailVerified())) {
                otpService.sendOtp(email);
            }
        });
        // hamesha same reply, taaki koi email check na kar sake
        return new MessageResponseDto("Agar account maujood hai to OTP bhej diya gaya hai");
    }

    public AuthResponseDto login(LoginRequestDto req) {
        String email = req.email().trim().toLowerCase();
        User user = userRepo.findByEmail(email).orElse(null);

        if (user == null || !passwordEncoder.matches(req.password(), user.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Email ya password galat hai");
        }
        if (!Boolean.TRUE.equals(user.getEmailVerified())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Pehle email verify karo");
        }

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        return new AuthResponseDto(token, user.getName(), user.getEmail(), user.getRole().name());
    }
}
