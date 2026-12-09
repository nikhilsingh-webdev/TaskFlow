package com.backend.taskflow.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.taskflow.Entity.Company;

public interface CompanyRepository extends JpaRepository<Company, Long> {

    Optional<Company> findByCompanyCode(String companyCode);

    boolean existsByCompanyCode(String companyCode);

    List<Company> findByNameContainingIgnoreCaseOrCompanyCodeContainingIgnoreCase(String name, String companyCode);
}
