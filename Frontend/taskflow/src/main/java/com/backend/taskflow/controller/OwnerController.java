package com.backend.taskflow.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.taskflow.dto.CompanyResponseDto;
import com.backend.taskflow.service.CompanyService;

import lombok.RequiredArgsConstructor;

// Sirf website owner (OWNER role) ke liye
@RestController
@RequestMapping("/api/owner")
@RequiredArgsConstructor
public class OwnerController {

    private final CompanyService companyService;

    @GetMapping("/companies")
    public List<CompanyResponseDto> getCompanies(@RequestParam(required = false) String search) {
        return companyService.listForOwner(search);
    }
}
