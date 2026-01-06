package org.example.parceldeliverytrackingsystem.controller

import org.example.parceldeliverytrackingsystem.model.Role
import org.example.parceldeliverytrackingsystem.repository.UserRepository
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = ["http://localhost:3000"])
class UserController(
    private val userRepository: UserRepository
) {

    @GetMapping
    fun getAllUsers() = userRepository.findAll()

    @DeleteMapping("/{id}")
    fun deleteUser(@PathVariable id: Long) {
        userRepository.deleteById(id)
    }

    @PutMapping("/{id}/role")
    fun updateRole(
        @PathVariable id: Long,
        @RequestBody body: Map<String, String>
    ): Any {
        val user = userRepository.findById(id).orElseThrow()
        user.role = Role.valueOf(body["role"]!!)
        return userRepository.save(user)
    }
}
