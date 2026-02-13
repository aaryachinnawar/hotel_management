import { useState, useEffect } from 'react';
import { roomService, bookingService, authService } from '../services/api';
import RoomList from '../components/RoomList';
import BookingForm from '../components/BookingForm';

function Home() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const user = authService.getCurrentUser();

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      setLoading(true);
      const data = await roomService.getAllRooms();
      setRooms(data);
    } catch (error) {
      setMessage('Failed to load rooms');
    } finally {
      setLoading(false);
    }
  };

  const handleBookRoom = (room) => {
    setSelectedRoom(room);
  };

  const handleSubmitBooking = async (bookingData) => {
    try {
      await bookingService.createBooking(user.id, selectedRoom.id, bookingData);
      setMessage('Booking created successfully!');
      setSelectedRoom(null);
      loadRooms(); // Refresh rooms
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to create booking');
    }
  };

  const handleCloseModal = () => {
    setSelectedRoom(null);
  };

  if (loading) {
    return <div className="loading">Loading rooms...</div>;
  }

  return (
    <div className="home-page">
      <div className="page-header">
        <h1>Available Rooms</h1>
        <p>Book your perfect stay</p>
      </div>

      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      <RoomList
        rooms={rooms}
        onBookRoom={handleBookRoom}
        isAdmin={user?.role === 'ROLE_ADMIN'}
      />

      {selectedRoom && (
        <BookingForm
          room={selectedRoom}
          user={user}
          onSubmit={handleSubmitBooking}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default Home;
