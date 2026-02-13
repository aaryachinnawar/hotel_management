-- ==========================================
-- Hotel Management System - Initial Data Setup
-- ==========================================

-- Create database (run this first)
CREATE DATABASE IF NOT EXISTS hotel_db;
USE hotel_db;

-- ==========================================
-- 1. CREATE USERS
-- ==========================================

-- Admin User (email: admin@hotel.com, password: admin123)
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@hotel.com', '$2a$10$EblZqNptyYvcLm/VwDCVAuBjzZOI7khzdyGPBr6RVnD9K3f/BsqhW', 'ROLE_ADMIN');

-- Regular User (email: user@hotel.com, password: user123)
INSERT INTO users (name, email, password, role) VALUES 
('John Doe', 'user@hotel.com', '$2a$10$3nCRVK5C8TqMPVvqCxL8POpGjqKCjmCh6Z1YxQYJxBvKjM8F3gPNO', 'ROLE_USER');

-- Additional Users
INSERT INTO users (name, email, password, role) VALUES 
('Jane Smith', 'jane@hotel.com', '$2a$10$3nCRVK5C8TqMPVvqCxL8POpGjqKCjmCh6Z1YxQYJxBvKjM8F3gPNO', 'ROLE_USER'),
('Bob Wilson', 'bob@hotel.com', '$2a$10$3nCRVK5C8TqMPVvqCxL8POpGjqKCjmCh6Z1YxQYJxBvKjM8F3gPNO', 'ROLE_USER');

-- ==========================================
-- 2. CREATE SAMPLE ROOMS
-- ==========================================

-- Single Rooms
INSERT INTO rooms (room_number, type, price, capacity, available) VALUES 
('101', 'SINGLE', 50.00, 1, true),
('102', 'SINGLE', 50.00, 1, true),
('103', 'SINGLE', 55.00, 1, true),
('104', 'SINGLE', 55.00, 1, true);

-- Double Rooms
INSERT INTO rooms (room_number, type, price, capacity, available) VALUES 
('201', 'DOUBLE', 80.00, 2, true),
('202', 'DOUBLE', 80.00, 2, true),
('203', 'DOUBLE', 85.00, 2, true),
('204', 'DOUBLE', 85.00, 2, true);

-- Deluxe Rooms
INSERT INTO rooms (room_number, type, price, capacity, available) VALUES 
('301', 'DELUXE', 120.00, 3, true),
('302', 'DELUXE', 120.00, 3, true),
('303', 'DELUXE', 150.00, 4, true),
('304', 'DELUXE', 150.00, 4, true);

-- ==========================================
-- 3. CREATE SAMPLE BOOKINGS (Optional)
-- ==========================================

-- Get user and room IDs first
SET @user_id = (SELECT id FROM users WHERE email = 'user@hotel.com');
SET @room_id_101 = (SELECT id FROM rooms WHERE room_number = '101');
SET @room_id_201 = (SELECT id FROM rooms WHERE room_number = '201');

-- Sample Booking 1 (Current booking)
INSERT INTO bookings (user_id, room_id, check_in_date, check_out_date, total_amount, status)
VALUES (@user_id, @room_id_101, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 3 DAY), 150.00, 'BOOKED');

-- Update room availability
UPDATE rooms SET available = false WHERE id = @room_id_101;

-- Sample Booking 2 (Past booking - checked out)
INSERT INTO bookings (user_id, room_id, check_in_date, check_out_date, total_amount, status)
VALUES (@user_id, @room_id_201, DATE_SUB(CURDATE(), INTERVAL 7 DAY), DATE_SUB(CURDATE(), INTERVAL 5 DAY), 160.00, 'CHECKED_OUT');

-- ==========================================
-- 4. VERIFY DATA
-- ==========================================

-- Check users
SELECT 'Users Created:' as Info;
SELECT id, name, email, role FROM users;

-- Check rooms
SELECT 'Rooms Created:' as Info;
SELECT id, room_number, type, price, capacity, available FROM rooms;

-- Check bookings
SELECT 'Bookings Created:' as Info;
SELECT b.id, u.name as user_name, r.room_number, b.check_in_date, b.check_out_date, b.total_amount, b.status
FROM bookings b
JOIN users u ON b.user_id = u.id
JOIN rooms r ON b.room_id = r.id;

-- ==========================================
-- 5. SUMMARY
-- ==========================================

SELECT 'Database Setup Complete!' as Status;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_rooms FROM rooms;
SELECT COUNT(*) as available_rooms FROM rooms WHERE available = true;
SELECT COUNT(*) as total_bookings FROM bookings;

-- ==========================================
-- DEFAULT LOGIN CREDENTIALS
-- ==========================================
-- Admin: admin@hotel.com / admin123
-- User:  user@hotel.com / user123
-- ==========================================
