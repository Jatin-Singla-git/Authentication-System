package com.jatin.authify.service.impl;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.properties.mail.smtp.from}")
    private String formEmail;

    public void sendWelcomeEmail(String toEmail,String name){
        SimpleMailMessage message=new SimpleMailMessage();
        message.setFrom(formEmail);
        message.setTo(toEmail);
        message.setSubject("welcme to our platform");
        message.setText("hello "+name+",\n\n thanks for registring with us! \n\n Regards \n Authify team");
        mailSender.send(message);
    }

    public void sendResetOtpEmail(String toEmail,String otp){
        SimpleMailMessage message=new SimpleMailMessage();
        message.setFrom(formEmail);
        message.setTo(toEmail);
        message.setSubject("password reset otp");
        message.setText("your otp for reseting your password id"+otp+" use this otp to procced next");
        mailSender.send(message);
    }

    public void sendOtpEmail(String toEmail,String otp){
        SimpleMailMessage message=new SimpleMailMessage();
        message.setFrom(formEmail);
        message.setTo(toEmail);
        message.setSubject("Account Verification otp");
        message.setText("your otp is"+otp+" verify your account using this otpt");
        mailSender.send(message);
    }
}
