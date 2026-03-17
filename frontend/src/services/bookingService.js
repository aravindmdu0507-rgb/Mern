import api from './api';

export const bookingService = {
    // Get all bookings (Admin: all, User: own)
    getBookings: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const { data } = await api.get(`/bookings?${queryString}`);
        return data;
    },

    // Get user's bookings
    getMyBookings: async () => {
        const { data } = await api.get('/bookings/my');
        return data;
    },

    // Get single booking by ID
    getBookingById: async (id) => {
        const { data } = await api.get(`/bookings/${id}`);
        return data;
    },

    // Create new booking
    createBooking: async (bookingData) => {
        const { data } = await api.post('/bookings', bookingData);
        return data;
    },

    // Update booking status (Admin only)
    updateBookingStatus: async (id, status) => {
        const { data } = await api.put(`/bookings/${id}`, { status });
        return data;
    },

    // Cancel booking
    cancelBooking: async (id, reason) => {
        const { data } = await api.put(`/bookings/${id}`, { status: 'cancelled', cancellationReason: reason });
        return data;
    },

    // Check vehicle availability
    checkAvailability: async (vehicleId, pickupDate, dropoffDate) => {
        const { data } = await api.post('/bookings/check-availability', {
            vehicleId,
            pickupDate,
            dropoffDate,
        });
        return data;
    },
};

export default bookingService;
