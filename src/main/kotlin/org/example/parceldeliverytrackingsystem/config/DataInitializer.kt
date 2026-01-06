package org.example.parceldeliverytrackingsystem.config

import org.example.parceldeliverytrackingsystem.model.Role
import org.example.parceldeliverytrackingsystem.model.User
import org.example.parceldeliverytrackingsystem.repository.UserRepository
import org.springframework.boot.CommandLineRunner
import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.crypto.password.PasswordEncoder

@Configuration
class DataInitializer {

    @Bean
    fun initUsers(
        userRepository: UserRepository,
        passwordEncoder: PasswordEncoder
    ): CommandLineRunner {
        return CommandLineRunner {
            // Check if admin exists (nullable check)
            if (userRepository.findByEmail("kharal@gmail.com") == null) {

                val admin = User(
                    email = "kharal@gmail.com",
                    password = passwordEncoder.encode("admin123"),
                    fullName = "Kharal Mukunda",
                    role = Role.ADMIN
                )

                userRepository.save(admin)
                println("✅ Default ADMIN created")
            }
        }
    }
}
