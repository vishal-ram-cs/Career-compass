package com.campusconnect.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.concurrent.ConcurrentHashMap;
import java.util.Random;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    private final ConcurrentHashMap<String, String> otpStorage = new ConcurrentHashMap<>();

    // Generates a random 6-digit OTP
    public String generateOtp(String email) {
        String otp = String.format("%06d", new Random().nextInt(999999));
        otpStorage.put(email, otp);
        return otp;
    }

    public boolean verifyOtp(String email, String otp) {
        if (otpStorage.containsKey(email) && otpStorage.get(email).equals(otp)) {
            otpStorage.remove(email); // consume OTP
            return true;
        }
        return false;
    }

    public void sendOtpEmail(String toEmail, String otp) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@campusconnect.com");
            message.setTo(toEmail);
            message.setSubject("Your Campus Connect Verification Code");
            message.setText("Dear User,\n\nYour verification code is: " + otp
                    + "\n\nPlease enter this code to verify your email. Have a great day!\n\nBest,\nCampus Connect Team");
            mailSender.send(message);
            System.out.println("OTP successfully sent to " + toEmail + ": " + otp);
        } catch (Exception e) {
            System.err.println("Could not send email to " + toEmail + ". This is expected if SMTP is not configured.");
            System.err.println("Here is your OTP for testing: " + otp);
        }
    }
}
