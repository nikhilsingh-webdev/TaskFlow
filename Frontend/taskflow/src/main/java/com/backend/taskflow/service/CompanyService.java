package com.backend.taskflow.service;

import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.Role;
import com.backend.taskflow.Entity.User;
import com.backend.taskflow.Repository.CompanyRepository;
import com.backend.taskflow.Repository.userRepository;
import com.backend.taskflow.dto.CompanyResponseDto;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CompanyService {

    // Confusing characters (0/O, 1/I) hata diye taaki code padhna easy ho
    private static final String CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final int CODE_LENGTH = 5;
    private static final SecureRandom RANDOM = new SecureRandom();

    private final CompanyRepository companyRepo;
    private final userRepository userRepo;

    // Naya company banao aur unique code (jaise TF-8K2P9) ke saath save karo
    public Company createCompany(String name) {
        Company company = new Company();
        company.setName(name.trim());
        company.setCompanyCode(generateUniqueCode());
        return companyRepo.save(company);
    }

    private String generateUniqueCode() {
        String code;
        do {
            StringBuilder sb = new StringBuilder("TF-");
            for (int i = 0; i < CODE_LENGTH; i++) {
                sb.append(CODE_CHARS.charAt(RANDOM.nextInt(CODE_CHARS.length())));
            }
            code = sb.toString();
        } while (companyRepo.existsByCompanyCode(code));
        return code;
    }

    // Website owner ke liye: saari registered companies (optional search ke saath)
    public List<CompanyResponseDto> listForOwner(String search) {
        List<Company> companies = (search == null || search.isBlank())
                ? companyRepo.findAll()
                : companyRepo.findByNameContainingIgnoreCaseOrCompanyCodeContainingIgnoreCase(search.trim(), search.trim());

        List<CompanyResponseDto> result = new ArrayList<>();
        for (Company c : companies) {
            User owner = userRepo.findFirstByCompanyAndRole(c, Role.ADMIN).orElse(null);
            // Sirf verified owner wali companies = sach me registered companies
            if (owner == null || !Boolean.TRUE.equals(owner.getEmailVerified())) {
                continue;
            }
            long employees = userRepo.countByCompanyAndRoleAndEmailVerifiedTrue(c, Role.EMPLOYEE);
            result.add(CompanyResponseDto.from(c, owner, employees));
        }
        return result;
    }
}
