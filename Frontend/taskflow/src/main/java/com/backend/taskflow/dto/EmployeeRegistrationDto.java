package com.backend.taskflow.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record EmployeeRegistrationDto(
        @NotBlank(message = "Name is must") String name,
        @NotBlank(message = "Email is required") @Email(message = "Plz write in correct formate") String email,
        @NotBlank(message = "Password is Required") @Size(min = 8, max = 16) String password,
        @NotBlank(message = "Company code is required") String companyCode) {
}
