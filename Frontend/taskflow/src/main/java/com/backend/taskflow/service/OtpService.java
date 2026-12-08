package com.backend.taskflow.service;

import java.security.SecureRandom;
import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.backend.taskflow.Entity.EmailOTP;
import com.backend.taskflow.Repository.EmailOtpRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OtpService {

    private static final int EXPIRY_MINUTES = 5;
    private static final int MAX_ATTEMPTS = 5;
    private static final int RESEND_COOLDOWN_SECONDS = 60;
    private static final SecureRandom RANDOM = new SecureRandom();

    private final EmailOtpRepository otpRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    public void sendOtp(String email) {
        var last = otpRepository.findTopByEmailOrderByCreatedAtDesc(email);

        if (last.isPresent()) {
            if (last.get().getCreatedAt().plusSeconds(RESEND_COOLDOWN_SECONDS).isAfter(LocalDateTime.now())) {
                throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                        RESEND_COOLDOWN_SECONDS + " second baad dobara OTP maango");
            }
            otpRepository.delete(last.get());
        }

        String otp = String.format("%06d", RANDOM.nextInt(1_000_000));

        EmailOTP record = new EmailOTP();
        record.setEmail(email);
        record.setOtp_hash(passwordEncoder.encode(otp));
        record.setExpiresAt(LocalDateTime.now().plusMinutes(EXPIRY_MINUTES));
        record.setAttempt(0);
        record.setCreatedAt(LocalDateTime.now());
        otpRepository.save(record);

        emailService.sendOtpEmail(email, otp);
    }

    public void verifyOtp(String email, String otp) {
        EmailOTP record = otpRepository.findTopByEmailOrderByCreatedAtDesc(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "OTP nahi mila, dobara maango"));

        if (record.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "OTP expire ho gaya, naya maango");
        }
        if (record.getAttempt() >= MAX_ATTEMPTS) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Bahut galat attempts, naya OTP maango");
        }
        if (!passwordEncoder.matches(otp, record.getOtp_hash())) {
            record.setAttempt(record.getAttempt() + 1);
            otpRepository.save(record);
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Galat OTP");
        }

        otpRepository.delete(record);
    }
}