package org.example.parceldeliverytrackingsystem.model

import jakarta.persistence.*

@Entity
@Table(name = "users")
data class User(

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    @Column(unique = true, nullable = false)
    val email: String,

    @Column(nullable = false)
    val password: String?,

    @Column(nullable = false)
    var fullName: String,  // non-nullable

    @Enumerated(EnumType.STRING)
    var role: Role = Role.USER
)
