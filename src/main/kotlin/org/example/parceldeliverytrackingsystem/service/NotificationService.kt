package org.example.parceldeliverytrackingsystem.service

import org.example.parceldeliverytrackingsystem.model.ParcelNotification
import org.springframework.messaging.simp.SimpMessagingTemplate
import org.springframework.stereotype.Service

@Service
class NotificationService(
    private val messagingTemplate: SimpMessagingTemplate
) {

    // Send toast with action type: CREATED, UPDATED, DELETED
    fun sendToast(message: String, action: String = "INFO") {
        messagingTemplate.convertAndSend(
            "/topic/parcel-notifications",
            ParcelNotification(
                action = action,
                message = message
            )
        )
    }
}
