import api from './api';

export const vehicleService = {
    // Get all vehicles with optional filters
    getVehicles: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const { data } = await api.get(`/vehicles?${queryString}`);
        return data;
    },

    // Get single vehicle by ID
    getVehicleById: async (id) => {
        const { data } = await api.get(`/vehicles/${id}`);
        return data;
    },

    // Create new vehicle (Admin only)
    createVehicle: async (vehicleData) => {
        const { data } = await api.post('/vehicles', vehicleData);
        return data;
    },

    // Update vehicle (Admin only)
    updateVehicle: async (id, vehicleData) => {
        const { data } = await api.put(`/vehicles/${id}`, vehicleData);
        return data;
    },

    // Delete vehicle (Admin only)
    deleteVehicle: async (id) => {
        const { data } = await api.delete(`/vehicles/${id}`);
        return data;
    },

    // Upload vehicle images (Admin only)
    uploadImages: async (id, formData) => {
        const { data } = await api.post(`/vehicles/${id}/images`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return data;
    },
};

export default vehicleService;
