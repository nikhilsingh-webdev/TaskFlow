package com.backend.taskflow.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long>{

    List<Task> findByCompanyOrderByWorkDateDescIdDesc(Company company);

   List<Task> findByAssigneeEmailOrderByWorkDateDescIdDesc(String email);

   Optional<Task> findByIdAndCompany(Long id, Company company);
}
