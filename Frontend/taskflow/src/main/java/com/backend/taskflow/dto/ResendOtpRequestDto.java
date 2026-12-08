package com.backend.taskflow.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record ResendOtpRequestDto (
    @NotBlank @Email String email
) {
    
}
