import { useState, useEffect } from 'react';
import { roomService } from '../services/api';
import RoomList from '../components/RoomList';

function AdminDashboard() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [formData, setFormData] = useState({
    roomNumber: '',
    type: 'SINGLE',
    price: '',
    capacity: '',
    available: true,
  });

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

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const roomData = {
        ...formData,
        price: parseFloat(formData.price),
        capacity: parseInt(formData.capacity),
      };

      if (editingRoom) {
        await roomService.updateRoom(editingRoom.id, roomData);
        setMessage('Room updated successfully');
      } else {
        await roomService.createRoom(roomData);
        setMessage('Room created successfully');
      }

      resetForm();
      loadRooms();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (room) => {
    setEditingRoom(room);
    setFormData({
      roomNumber: room.roomNumber,
      type: room.type,
      price: room.price.toString(),
      capacity: room.capacity.toString(),
      available: room.available,
    });
    setShowForm(true);
  };

  const handleDelete = async (roomId) => {
    if (!window.confirm('Are you sure you want to delete this room?')) {
      return;
    }

    try {
      await roomService.deleteRoom(roomId);
      setMessage('Room deleted successfully');
      loadRooms();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to delete room');
    }
  };

  const resetForm = () => {
    setFormData({
      roomNumber: '',
      type: 'SINGLE',
      price: '',
      capacity: '',
      available: true,
    });
    setEditingRoom(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add New Room'}
        </button>
      </div>

      {message && (
        <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {showForm && (
        <div className="room-form">
          <h2>{editingRoom ? 'Edit Room' : 'Add New Room'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Room Number</label>
                <input
                  type="text"
                  name="roomNumber"
                  value={formData.roomNumber}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 101"
                />
              </div>

              <div className="form-group">
                <label>Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="SINGLE">Single</option>
                  <option value="DOUBLE">Double</option>
                  <option value="DELUXE">Deluxe</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price per Night ($)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                  placeholder="e.g., 99.99"
                />
              </div>

              <div className="form-group">
                <label>Capacity</label>
                <input
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  required
                  min="1"
                  placeholder="e.g., 2"
                />
              </div>
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="available"
                  checked={formData.available}
                  onChange={handleChange}
                />
                Available
              </label>
            </div>

            <div className="form-actions">
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {editingRoom ? 'Update Room' : 'Create Room'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{rooms.length}</h3>
          <p>Total Rooms</p>
        </div>
        <div className="stat-card">
          <h3>{rooms.filter(r => r.available).length}</h3>
          <p>Available</p>
        </div>
        <div className="stat-card">
          <h3>{rooms.filter(r => !r.available).length}</h3>
          <p>Booked</p>
        </div>
      </div>

      <RoomList
        rooms={rooms}
        onBookRoom={() => {}}
        isAdmin={true}
        onEditRoom={handleEdit}
        onDeleteRoom={handleDelete}
      />
    </div>
  );
}

export default AdminDashboard;
