package org.example.parceldeliverytrackingsystem.service

import org.example.parceldeliverytrackingsystem.model.Parcel
import org.example.parceldeliverytrackingsystem.repository.ParcelRepository
import org.springframework.stereotype.Service

@Service
class ParcelService(
    private val parcelRepository: ParcelRepository
) {

    fun createParcel(parcel: Parcel): Parcel {
        // parcelInfo is automatically saved as part of Parcel
        return parcelRepository.save(parcel)
    }

    fun getParcel(id: Long): Parcel? =
        parcelRepository.findById(id).orElse(null)

    fun getAllParcels(): List<Parcel> =
        parcelRepository.findAll()

    fun updateStatus(id: Long, status: String): Parcel? {
        val parcel = parcelRepository.findById(id).orElse(null)

        parcel?.let {
            it.status = status
            return parcelRepository.save(it)
        }
        return null
    }



}
