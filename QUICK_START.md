# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Start MySQL Database
Make sure MySQL is running on your system.

### Step 2: Create Database
```sql
CREATE DATABASE hotel_db;
```

### Step 3: Update Database Password
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.password=YOUR_PASSWORD
```

### Step 4: Start Backend
```bash
cd backend
mvnw spring-boot:run
```
Wait for "Started BackendApplication" message.

### Step 5: Start Frontend
Open a new terminal:
```bash
cd frontend
npm run dev
```

### Step 6: Open Browser
Navigate to: `http://localhost:5173`

### Step 7: Register & Login
1. Click "Register" on the login page
2. Create your account
3. Login with your credentials

### Step 8: Create Test Admin User (Optional)
To access admin features, insert an admin user in MySQL:

```sql
-- Generate hashed password first using the backend
-- Or use pre-generated hash for "admin123"

INSERT INTO users (name, email, password, role) 
VALUES ('Admin User', 'admin@hotel.com', 
'$2a$10$EblZqNptyYvcLm/VwDCVAuBjzZOI7khzdyGPBr6RVnD9K3f/BsqhW', 
'ROLE_ADMIN');
```

Default credentials: `admin@hotel.com` / `admin123`

### Step 9: Test the Application

**As Regular User:**
- Browse rooms on home page
- Click "Book Now" on available rooms
- Select check-in and check-out dates
- View your bookings in "My Bookings"
- Cancel bookings if needed

**As Admin:**
- Access "Admin Dashboard"
- View statistics
- Add new rooms
- Edit room details
- Delete rooms
- Manage all bookings

## 📱 Application Flow

```
Login/Register → Home (View Rooms) → Book Room → My Bookings
                    ↓
              Admin Dashboard (Admin only)
```

## 🎯 Test Scenarios

### Scenario 1: Book a Room
1. Login as user
2. Go to Home
3. Click "Book Now" on any available room
4. Select dates (check-out must be after check-in)
5. Review total amount
6. Click "Confirm Booking"
7. Room status changes to "Booked"

### Scenario 2: Manage Rooms (Admin)
1. Login as admin
2. Go to "Admin Dashboard"
3. Click "+ Add New Room"
4. Fill in room details
5. Click "Create Room"
6. New room appears in the list

### Scenario 3: Cancel Booking
1. Go to "My Bookings"
2. Find a booking with "BOOKED" status
3. Click "Cancel Booking"
4. Confirm cancellation
5. Room becomes available again

## 🔧 Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify database credentials
- Ensure port 8080 is free

### Frontend won't start
- Run `npm install` first
- Check Node.js version (16+)
- Ensure port 5173 is free

### Login fails
- Check backend is running
- Verify user exists in database
- Check browser console for errors

### CORS errors
- Verify backend CORS configuration
- Check frontend API URL is correct
- Clear browser cache

## 📊 Sample Data

After starting the application, you can add sample rooms via Admin Dashboard:

**Room 101** - Single - $50/night - Capacity: 1
**Room 102** - Double - $80/night - Capacity: 2
**Room 201** - Deluxe - $120/night - Capacity: 3

## 🎉 You're Ready!

Your Hotel Management System is now fully functional!

For detailed documentation, see [README.md](README.md)
