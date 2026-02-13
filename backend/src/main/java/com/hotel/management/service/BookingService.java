package com.hotel.management.service;

import com.hotel.management.model.Booking;
import com.hotel.management.model.Room;
import com.hotel.management.model.User;
import com.hotel.management.repository.BookingRepository;
import com.hotel.management.repository.RoomRepository;
import com.hotel.management.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;

    public BookingService(
            BookingRepository bookingRepository,
            RoomRepository roomRepository,
            UserRepository userRepository) {
        this.bookingRepository = bookingRepository;
        this.roomRepository = roomRepository;
        this.userRepository = userRepository;
    }

    // CREATE booking
    public Booking createBooking(Long userId, Long roomId, Booking booking) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found"));

        // 🔥 Overlapping date check
        List<Booking> overlappingBookings =
                bookingRepository.findByRoomIdAndStatusNotAndCheckOutDateGreaterThanAndCheckInDateLessThan(
                        roomId,
                        "CANCELLED",
                        booking.getCheckInDate(),
                        booking.getCheckOutDate()
                );

        if (!overlappingBookings.isEmpty()) {
            throw new RuntimeException("Room already booked for selected dates");
        }

        // 💡 CALCULATE NIGHTS
        long nights = ChronoUnit.DAYS.between(
                booking.getCheckInDate(),
                booking.getCheckOutDate()
        );

        if (nights <= 0) {
            throw new RuntimeException("Invalid booking dates");
        }

        // 💰 CALCULATE TOTAL
        double totalAmount = nights * room.getPrice();

        booking.setUser(user);
        booking.setRoom(room);
        booking.setStatus("BOOKED");
        booking.setTotalAmount(totalAmount);   // ✅ THIS WAS MISSING

        room.setAvailable(false);
        roomRepository.save(room);

        return bookingRepository.save(booking);
    }

    // GET all bookings
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // GET bookings by user
    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    // CANCEL booking
    @Transactional
    public Booking cancelBooking(Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if ("CANCELLED".equals(booking.getStatus())) {
            throw new RuntimeException("Booking already cancelled");
        }

        booking.setStatus("CANCELLED");

        Room room = booking.getRoom();
        room.setAvailable(true);

        roomRepository.save(room);
        return bookingRepository.save(booking);
    }
}