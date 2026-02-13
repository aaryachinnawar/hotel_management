# Hotel Management System

A full-stack hotel management application with user authentication, room booking, and admin dashboard.

## 🚀 Features

### User Features
- User registration and login
- Browse available rooms
- Filter rooms by type (Single, Double, Deluxe) and availability
- Book rooms with date selection
- View booking history
- Cancel bookings

### Admin Features
- Admin dashboard with statistics
- Add, edit, and delete rooms
- View all bookings
- Manage room availability

## 🛠️ Tech Stack

### Backend
- **Framework**: Spring Boot 3.2.2
- **Database**: MySQL
- **Security**: Spring Security (HTTP Basic Auth)
- **ORM**: Spring Data JPA
- **Language**: Java 17
- **Build Tool**: Maven

### Frontend
- **Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.8
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Custom CSS

## 📋 Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+
- Node.js 16+ and npm
- Git (optional)

## 🔧 Installation & Setup

### 1. Database Setup

Create MySQL database:
```sql
CREATE DATABASE hotel_db;
```

Update database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hotel_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 2. Backend Setup

Navigate to backend directory:
```bash
cd backend
```

Build the project:
```bash
mvnw clean install
```

Run the application:
```bash
mvnw spring-boot:run
```

Backend will start on `http://localhost:8080`

### 3. Frontend Setup

Navigate to frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Frontend will start on `http://localhost:5173`

## 📊 Database Schema

### Users Table
- `id` - Primary Key
- `name` - User's full name
- `email` - Unique email (username)
- `password` - BCrypt hashed password
- `role` - ROLE_USER or ROLE_ADMIN

### Rooms Table
- `id` - Primary Key
- `room_number` - Unique room identifier
- `type` - SINGLE, DOUBLE, or DELUXE
- `price` - Price per night
- `capacity` - Maximum occupancy
- `available` - Availability status

### Bookings Table
- `id` - Primary Key
- `user_id` - Foreign Key to Users
- `room_id` - Foreign Key to Rooms
- `check_in_date` - Check-in date
- `check_out_date` - Check-out date
- `total_amount` - Total booking cost
- `status` - BOOKED, CHECKED_IN, CHECKED_OUT, or CANCELLED

## 🔐 Default Users

You need to manually insert users with hashed passwords. Use the `PasswordGenerator` utility:

```bash
cd backend
mvnw exec:java -Dexec.mainClass="com.hotel.management.util.PasswordGenerator"
```

Insert users in MySQL:
```sql
-- Admin User
INSERT INTO users (name, email, password, role) 
VALUES ('Admin', 'admin@hotel.com', '$2a$10$...', 'ROLE_ADMIN');

-- Regular User
INSERT INTO users (name, email, password, role) 
VALUES ('John Doe', 'user@hotel.com', '$2a$10$...', 'ROLE_USER');
```

Or use the registration feature in the frontend!

## 🌐 API Endpoints

### Public Endpoints
- `POST /api/users/register` - Register new user
- `GET /api/test` - Health check

### User Endpoints (Authenticated)
- `GET /api/users/me` - Get current user info
- `GET /api/bookings/user/{userId}` - Get user's bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/{id}/cancel` - Cancel booking

### Admin Endpoints (Admin Only)
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Create room
- `PUT /api/rooms/{id}` - Update room
- `DELETE /api/rooms/{id}` - Delete room
- `GET /api/rooms/available` - Get available rooms
- `GET /api/bookings` - Get all bookings
- `GET /api/users` - Get all users

## 🎨 Screenshots & Usage

### Login/Register
- Navigate to login page
- Register a new account or login with existing credentials
- Admin credentials required for admin dashboard access

### User Dashboard
- View all available rooms
- Filter by room type or availability
- Click "Book Now" to make a reservation
- Navigate to "My Bookings" to view your booking history

### Admin Dashboard
- View statistics (Total, Available, Booked rooms)
- Add new rooms with room number, type, price, and capacity
- Edit existing room details
- Delete rooms (if not booked)

## 🔒 Security Features

- HTTP Basic Authentication
- BCrypt password encryption
- Role-based access control (RBAC)
- CORS configuration for frontend-backend communication
- Protected routes on frontend
- Input validation on both frontend and backend

## 🐛 Troubleshooting

### Backend Issues
- **Database connection error**: Check MySQL is running and credentials are correct
- **Port 8080 already in use**: Stop other applications or change port in `application.properties`
- **Authentication fails**: Ensure password is correctly hashed using BCryptPasswordEncoder

### Frontend Issues
- **CORS errors**: Verify backend CORS configuration includes `http://localhost:5173`
- **API calls fail**: Ensure backend is running on port 8080
- **Routing issues**: Clear browser cache and restart dev server

## 📝 Development Notes

### Adding New Features
1. Backend: Create Model → Repository → Service → Controller
2. Frontend: Create component → Add to routing → Style with CSS
3. Update API service layer for new endpoints

### Code Structure
- **Backend**: Follows MVC pattern with clear separation of concerns
- **Frontend**: Component-based architecture with centralized state management
- **Styling**: Custom CSS with responsive design

## 🚀 Deployment

### Backend Deployment
```bash
mvnw clean package
java -jar target/management-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
```bash
npm run build
# Deploy dist/ folder to hosting service
```

## 📄 License

This project is open source and available for educational purposes.

## 👥 Contributors

- Your Name - Full Stack Developer

## 🤝 Support

For issues or questions, please create an issue in the repository.
