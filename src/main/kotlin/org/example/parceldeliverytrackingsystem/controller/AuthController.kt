package org.example.parceldeliverytrackingsystem.controller

import org.example.parceldeliverytrackingsystem.model.Role
import org.example.parceldeliverytrackingsystem.model.User
import org.example.parceldeliverytrackingsystem.repository.UserRepository
import org.example.parceldeliverytrackingsystem.todo.AuthRequest
import org.springframework.http.ResponseEntity
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = ["http://localhost:3000"])
class AuthController(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder
) {

    // ✅ REGISTER (email + password + full name)
    @PostMapping("/register")
    fun register(@RequestBody request: AuthRequest): ResponseEntity<Any> {
        // Check if email exists (nullable check)
        if (userRepository.findByEmail(request.email) != null) {
            return ResponseEntity.badRequest().body("Email already exists")
        }

        val user = User(
            email = request.email,
            password = passwordEncoder.encode(request.password),
            fullName = request.fullName ?: "User",
            role = Role.USER
        )

        userRepository.save(user)

        return ResponseEntity.ok(
            mapOf(
                "id" to user.id,
                "email" to user.email,
                "fullName" to user.fullName,
                "role" to user.role
            )
        )
    }

    // ✅ LOGIN
    @PostMapping("/login")
    fun login(@RequestBody request: AuthRequest): ResponseEntity<Any> {
        val user = userRepository.findByEmail(request.email)
            ?: return ResponseEntity.status(401).body("Invalid email or password")

        if (!passwordEncoder.matches(request.password, user.password)) {
            return ResponseEntity.status(401).body("Invalid email or password")
        }

        return ResponseEntity.ok(
            mapOf(
                "id" to user.id,
                "email" to user.email,
                "fullName" to user.fullName,
                "role" to user.role
            )
        )
    }
}
