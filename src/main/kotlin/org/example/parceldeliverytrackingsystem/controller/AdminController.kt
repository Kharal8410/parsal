package org.example.parceldeliverytrackingsystem.controller

import org.example.parceldeliverytrackingsystem.model.Role
import org.example.parceldeliverytrackingsystem.repository.UserRepository
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/admin")
class AdminController(
    private val userRepository: UserRepository
) {

    @PutMapping("/make-admin/{id}")
    fun promoteUser(@PathVariable id: Long): ResponseEntity<String> {

        val user = userRepository.findById(id)
            .orElseThrow { RuntimeException("User not found") }

        user.role = Role.ADMIN
        userRepository.save(user)

        return ResponseEntity.ok("User promoted to ADMIN")
    }
}
