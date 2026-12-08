package com.backend.taskflow.Repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.taskflow.Entity.Role;
import com.backend.taskflow.Entity.User;

public interface userRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRoleAndEmailVerifiedTrueOrderByNameAsc(Role role);
}