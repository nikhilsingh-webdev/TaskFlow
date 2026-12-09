package com.backend.taskflow.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.taskflow.Entity.Company;
import com.backend.taskflow.Entity.Role;
import com.backend.taskflow.Entity.User;

public interface userRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    // Ek company ke verified users (admin ya employee) — company data isolation ke liye
    List<User> findByCompanyAndRoleAndEmailVerifiedTrueOrderByNameAsc(Company company, Role role);

    // Company ka owner (ADMIN) — website owner tab ke liye
    Optional<User> findFirstByCompanyAndRole(Company company, Role role);

    // Ek company me kitne verified employees hain
    long countByCompanyAndRoleAndEmailVerifiedTrue(Company company, Role role);
}
