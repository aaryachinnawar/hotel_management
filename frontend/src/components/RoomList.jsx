import { useState } from 'react';

function RoomList({ rooms, onBookRoom, isAdmin, onEditRoom, onDeleteRoom }) {
  const [filter, setFilter] = useState('all');

  const filteredRooms = rooms.filter((room) => {
    if (filter === 'all') return true;
    if (filter === 'available') return room.available;
    return room.type === filter;
  });

  return (
    <div className="room-list-container">
      <div className="filter-bar">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All Rooms
        </button>
        <button
          className={filter === 'available' ? 'active' : ''}
          onClick={() => setFilter('available')}
        >
          Available
        </button>
        <button
          className={filter === 'SINGLE' ? 'active' : ''}
          onClick={() => setFilter('SINGLE')}
        >
          Single
        </button>
        <button
          className={filter === 'DOUBLE' ? 'active' : ''}
          onClick={() => setFilter('DOUBLE')}
        >
          Double
        </button>
        <button
          className={filter === 'DELUXE' ? 'active' : ''}
          onClick={() => setFilter('DELUXE')}
        >
          Deluxe
        </button>
      </div>

      {filteredRooms.length === 0 ? (
        <p className="no-rooms">No rooms found</p>
      ) : (
        <div className="room-grid">
          {filteredRooms.map((room) => (
            <div key={room.id} className={`room-card ${!room.available ? 'unavailable' : ''}`}>
              <div className="room-header">
                <h3>Room {room.roomNumber}</h3>
                <span className={`status ${room.available ? 'available' : 'booked'}`}>
                  {room.available ? 'Available' : 'Booked'}
                </span>
              </div>
              
              <div className="room-details">
                <p><strong>Type:</strong> {room.type}</p>
                <p><strong>Capacity:</strong> {room.capacity} people</p>
                <p className="price"><strong>Price:</strong> ${room.price}/night</p>
              </div>

              <div className="room-actions">
                {!isAdmin && room.available && (
                  <button
                    className="btn-book"
                    onClick={() => onBookRoom(room)}
                  >
                    Book Now
                  </button>
                )}

                {isAdmin && (
                  <>
                    <button
                      className="btn-edit"
                      onClick={() => onEditRoom(room)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => onDeleteRoom(room.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RoomList;
