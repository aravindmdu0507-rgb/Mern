import api from './api';

export const serviceService = {
    // Get all service types
    getServiceTypes: async () => {
        const { data } = await api.get('/services/types');
        return data;
    },

    // Create service type (Admin only)
    createServiceType: async (serviceData) => {
        const { data } = await api.post('/services/types', serviceData);
        return data;
    },

    // Update service type (Admin only)
    updateServiceType: async (id, serviceData) => {
        const { data } = await api.put(`/services/types/${id}`, serviceData);
        return data;
    },

    // Delete service type (Admin only)
    deleteServiceType: async (id) => {
        const { data } = await api.delete(`/services/types/${id}`);
        return data;
    },

    // Create service appointment
    createAppointment: async (appointmentData) => {
        const { data } = await api.post('/services/appointments', appointmentData);
        return data;
    },

    // Get all appointments (Service Manager)
    getAppointments: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const { data } = await api.get(`/services/appointments?${queryString}`);
        return data;
    },

    // Get my appointments
    getMyAppointments: async () => {
        const { data } = await api.get('/services/appointments/my');
        return data;
    },

    // Update appointment (Service Manager)
    updateAppointment: async (id, appointmentData) => {
        const { data } = await api.put(`/services/appointments/${id}`, appointmentData);
        return data;
    },
};

export default serviceService;
