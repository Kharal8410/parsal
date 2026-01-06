package org.example.parceldeliverytrackingsystem.repository

import org.example.parceldeliverytrackingsystem.model.Parcel
import org.springframework.data.jpa.repository.JpaRepository

interface ParcelRepository : JpaRepository<Parcel, Long>
