package org.example.parceldeliverytrackingsystem.controller

import org.example.parceldeliverytrackingsystem.model.Parcel
import org.example.parceldeliverytrackingsystem.repository.ParcelRepository
import org.example.parceldeliverytrackingsystem.service.NotificationService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.*

@CrossOrigin(origins = ["http://localhost:3000"])
@RestController
@RequestMapping("/api/parcels")
class ParcelController(
    private val parcelRepository: ParcelRepository,
    private val notificationService: NotificationService
) {

    @GetMapping
    fun getAllParcels(): List<Parcel> =
        parcelRepository.findAll()

    // CREATE
    @PostMapping
    fun createParcel(@RequestBody parcel: Parcel): Parcel {
        val saved = parcelRepository.save(parcel)
        notificationService.sendToast("📦 Parcel created successfully", "CREATED")
        return saved
    }

    // UPDATE
    @PutMapping("/{id}")
    fun updateParcel(
        @PathVariable id: Long,
        @RequestBody updatedParcel: Parcel
    ): ResponseEntity<Parcel> {

        val parcelOpt = parcelRepository.findById(id)
        return if (parcelOpt.isPresent) {
            val p = parcelOpt.get()

            // Only update allowed fields (senderName remains unchanged for users)
            p.receiverName = updatedParcel.receiverName
            p.parcelName = updatedParcel.parcelName
            p.parcelDescription = updatedParcel.parcelDescription
            if (updatedParcel.status in listOf("CREATED", "IN_TRANSIT", "DELIVERED")) {
                p.status = updatedParcel.status
            }

            val saved = parcelRepository.save(p)
            notificationService.sendToast("✏️ Parcel updated successfully", "UPDATED")
            ResponseEntity.ok(saved)
        } else {
            ResponseEntity.notFound().build()
        }
    }



    // DELETE
    @DeleteMapping("/{id}")
    fun deleteParcel(@PathVariable id: Long): ResponseEntity<Void> {
        return if (parcelRepository.existsById(id)) {
            parcelRepository.deleteById(id)
            notificationService.sendToast("❌ Parcel deleted successfully", "DELETED")
            ResponseEntity.noContent().build()
        } else {
            ResponseEntity.notFound().build()
        }
    }
}
