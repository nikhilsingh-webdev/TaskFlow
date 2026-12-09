package com.backend.taskflow.dto;

import com.backend.taskflow.Entity.Company;

public record CompanyInfoDto(String name, String companyCode) {

    public static CompanyInfoDto from(Company c) {
        return new CompanyInfoDto(c.getName(), c.getCompanyCode());
    }
}
