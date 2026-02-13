package com.hotel.management.repository;

import com.hotel.management.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserId(Long userId);

    List<Booking> findByRoomId(Long roomId);

    List<Booking> findByStatus(String status);
    
    List<Booking> findByRoomIdAndStatusNotAndCheckOutDateGreaterThanAndCheckInDateLessThan(
            Long roomId,
            String status,
            LocalDate checkInDate,
            LocalDate checkOutDate
    );
}