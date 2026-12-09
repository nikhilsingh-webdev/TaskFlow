package com.backend.taskflow.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.Project;

public interface ProjectRepository extends JpaRepository <Project, Long> {

    List<Project> findByCompanyOrderByIdDesc(Company company);

    Optional<Project> findByIdAndCompany(Long id, Company company);
}
