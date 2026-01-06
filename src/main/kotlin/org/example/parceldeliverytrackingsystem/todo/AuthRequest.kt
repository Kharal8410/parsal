package org.example.parceldeliverytrackingsystem.todo

data class AuthRequest(
    val email: String,
    val password: String,
    val fullName: String? = null
)
