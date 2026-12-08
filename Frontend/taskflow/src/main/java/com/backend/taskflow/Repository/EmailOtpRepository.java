package com.backend.taskflow.Repository;

import java.lang.StackWalker.Option;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.taskflow.Entity.EmailOTP;

import jakarta.validation.constraints.Email;
import java.util.List;


public interface EmailOtpRepository extends JpaRepository<EmailOTP, Long>{
    Optional<EmailOTP> findTopByEmailOrderByCreatedAtDesc(String email);
}
