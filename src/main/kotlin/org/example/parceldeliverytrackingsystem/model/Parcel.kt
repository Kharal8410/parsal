package org.example.parceldeliverytrackingsystem.model

import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import java.time.LocalDateTime

@Entity
data class Parcel(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    var senderName: String = "",
    var receiverName: String = "",


    var parcelName: String = "",
    var parcelDescription: String = "",



    var status: String = "CREATED",

    val createdAt: LocalDateTime = LocalDateTime.now()
)
