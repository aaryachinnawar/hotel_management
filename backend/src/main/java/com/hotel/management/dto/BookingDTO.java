package com.hotel.management.dto;

import java.time.LocalDate;

public class BookingDTO {

    private final Long id;
    private final UserDTO user;
    private final RoomDTO room;
    private final LocalDate checkInDate;
    private final LocalDate checkOutDate;
    private final double totalAmount;
    private final String status;

    public BookingDTO(Long id, UserDTO user, RoomDTO room,
                      LocalDate checkInDate, LocalDate checkOutDate,
                      double totalAmount, String status) {
        this.id = id;
        this.user = user;
        this.room = room;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.totalAmount = totalAmount;
        this.status = status;
    }

    // getters only (immutable DTO)
    public Long getId() {
        return id;
    }

    public UserDTO getUser() {
        return user;
    }

    public RoomDTO getRoom() {
        return room;
    }

    public LocalDate getCheckInDate() {
        return checkInDate;
    }

    public LocalDate getCheckOutDate() {
        return checkOutDate;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public String getStatus() {
        return status;
    }
}