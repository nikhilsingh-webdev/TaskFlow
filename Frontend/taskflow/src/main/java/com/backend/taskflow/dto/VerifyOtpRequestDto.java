package com.backend.taskflow.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record VerifyOtpRequestDto(
     @NotBlank @Email String email,
     @NotBlank @Pattern (regexp = "\\d{6}", message = "OTP 6 digit ka hona chahiye") String otp) {
    
}
