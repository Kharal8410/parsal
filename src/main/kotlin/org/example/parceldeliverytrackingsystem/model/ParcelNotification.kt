package org.example.parceldeliverytrackingsystem.model



data class ParcelNotification(
    val action: String,   // CREATED, UPDATED, DELETED
    val message: String,  // Human-readable message
    val timestamp: Long = System.currentTimeMillis()
)
