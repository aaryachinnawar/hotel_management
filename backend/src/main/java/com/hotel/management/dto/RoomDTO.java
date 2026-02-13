package com.hotel.management.dto;

public class RoomDTO {

    private final Long id;
    private final String roomNumber;
    private final String type;
    private final double price;
    private final int capacity;
    private final boolean available;

    public RoomDTO(Long id, String roomNumber, String type,
                   double price, int capacity, boolean available) {
        this.id = id;
        this.roomNumber = roomNumber;
        this.type = type;
        this.price = price;
        this.capacity = capacity;
        this.available = available;
    }

    // getters only (immutable DTO)
    public Long getId() {
        return id;
    }

    public String getRoomNumber() {
        return roomNumber;
    }

    public String getType() {
        return type;
    }

    public double getPrice() {
        return price;
    }

    public int getCapacity() {
        return capacity;
    }

    public boolean isAvailable() {
        return available;
    }
}