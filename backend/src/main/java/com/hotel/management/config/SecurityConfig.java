package com.hotel.management.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                // Public endpoints
                .requestMatchers("/api/users/register", "/api/test").permitAll()

                // Authenticated users can access their own info
                .requestMatchers("/api/users/me").authenticated()

                // Rooms - GET for all authenticated users, POST/PUT/DELETE for ADMIN only
                .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/rooms/**").authenticated()
                .requestMatchers(org.springframework.http.HttpMethod.POST, "/api/rooms/**").hasRole("ADMIN")
                .requestMatchers(org.springframework.http.HttpMethod.PUT, "/api/rooms/**").hasRole("ADMIN")
                .requestMatchers(org.springframework.http.HttpMethod.DELETE, "/api/rooms/**").hasRole("ADMIN")
                
                // User management - ADMIN only
                .requestMatchers("/api/users/**").hasRole("ADMIN")

                // Bookings - USER + ADMIN
                .requestMatchers("/api/bookings/**").hasAnyRole("USER", "ADMIN")

                // everything else
                .anyRequest().authenticated()
            )
            .httpBasic(basic -> {}); // 🔐 Basic Auth enabled

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}