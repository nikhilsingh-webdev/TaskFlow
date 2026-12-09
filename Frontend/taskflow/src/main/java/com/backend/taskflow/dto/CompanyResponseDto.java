package com.backend.taskflow.dto;

import java.time.LocalDateTime;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.User;

public record CompanyResponseDto(
        Long id,
        String name,
        String companyCode,
        String ownerName,
        String ownerEmail,
        long employeeCount,
        LocalDateTime createdAt) {

    public static CompanyResponseDto from(Company c, User owner, long employeeCount) {
        return new CompanyResponseDto(
                c.getId(),
                c.getName(),
                c.getCompanyCode(),
                owner == null ? null : owner.getName(),
                owner == null ? null : owner.getEmail(),
                employeeCount,
                c.getCreatedAt());
    }
}
