import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth interceptor
api.interceptors.request.use((config) => {
  const auth = localStorage.getItem('auth');
  if (auth) {
    config.headers.Authorization = `Basic ${auth}`;
  }
  return config;
});

// Auth Service
export const authService = {
  login: async (email, password) => {
    const credentials = btoa(`${email}:${password}`);
    localStorage.setItem('auth', credentials);
    
    try {
      // Get user info from backend
      const response = await api.get('/users/me');
      const userInfo = response.data;
      
      localStorage.setItem('user', JSON.stringify(userInfo));
      return { success: true, user: userInfo };
    } catch (error) {
      localStorage.removeItem('auth');
      throw error;
    }
  },

  register: async (name, email, password) => {
    try {
      const payload = {
        name: name || '',
        email: email || '',
        password: password || '',
      };
      console.log('Registering with payload:', payload);
      
      const response = await axios.post(`${API_BASE_URL}/users/register`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Registration error:', error.response?.data || error.message);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('auth');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return localStorage.getItem('auth') !== null;
  },
};

// Room Service
export const roomService = {
  getAllRooms: async () => {
    const response = await api.get('/rooms');
    return response.data;
  },

  getAvailableRooms: async () => {
    const response = await api.get('/rooms/available');
    return response.data;
  },

  createRoom: async (room) => {
    const response = await api.post('/rooms', room);
    return response.data;
  },

  updateRoom: async (id, room) => {
    const response = await api.put(`/rooms/${id}`, room);
    return response.data;
  },

  deleteRoom: async (id) => {
    await api.delete(`/rooms/${id}`);
  },
};

// Booking Service
export const bookingService = {
  createBooking: async (userId, roomId, booking) => {
    const response = await api.post(`/bookings?userId=${userId}&roomId=${roomId}`, booking);
    return response.data;
  },

  getAllBookings: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },

  getUserBookings: async (userId) => {
    const response = await api.get(`/bookings/user/${userId}`);
    return response.data;
  },

  cancelBooking: async (bookingId) => {
    const response = await api.put(`/bookings/${bookingId}/cancel`);
    return response.data;
  },
};

export default api;
