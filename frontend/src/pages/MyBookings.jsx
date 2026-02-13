import { useState, useEffect } from 'react';
import { bookingService, authService } from '../services/api';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const user = authService.getCurrentUser();

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const data = await bookingService.getUserBookings(user?.id);
      setBookings(data);
    } catch (error) {
      setMessage('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await bookingService.cancelBooking(bookingId);
      setMessage('Booking cancelled successfully');
      loadBookings();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to cancel booking');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return <div className="loading">Loading bookings...</div>;
  }

  return (
    <div className="my-bookings-page">
      <div className="page-header">
        <h1>My Bookings</h1>
      </div>

      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <p>You have no bookings yet</p>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map((booking) => (
            <div key={booking.id} className={`booking-card status-${booking.status.toLowerCase()}`}>
              <div className="booking-header">
                <h3>Room {booking.room.roomNumber}</h3>
                <span className={`status ${booking.status.toLowerCase()}`}>
                  {booking.status}
                </span>
              </div>

              <div className="booking-details">
                <div className="detail-row">
                  <span><strong>Room Type:</strong></span>
                  <span>{booking.room.type}</span>
                </div>
                <div className="detail-row">
                  <span><strong>Check-in:</strong></span>
                  <span>{formatDate(booking.checkInDate)}</span>
                </div>
                <div className="detail-row">
                  <span><strong>Check-out:</strong></span>
                  <span>{formatDate(booking.checkOutDate)}</span>
                </div>
                <div className="detail-row">
                  <span><strong>Total Amount:</strong></span>
                  <span className="amount">${booking.totalAmount}</span>
                </div>
              </div>

              {booking.status === 'BOOKED' && (
                <div className="booking-actions">
                  <button
                    className="btn-cancel"
                    onClick={() => handleCancelBooking(booking.id)}
                  >
                    Cancel Booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBookings;
