package com.backend.taskflow.Entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity 
@Table (name = "email_otp")
@Getter 
@Setter 
@NoArgsConstructor 
@AllArgsConstructor 
public class EmailOTP {
    
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column (nullable = false)
    private String email;

    @Column (nullable = false)
    private String otp_hash;
    @Column(nullable = false) private LocalDateTime expiresAt;
    @Column (nullable = false)
    private int attempt = 0;

    private LocalDateTime createdAt = LocalDateTime.now();
}
