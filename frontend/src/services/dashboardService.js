import api from './api';

export const dashboardService = {
    // Get dashboard statistics (Admin only)
    getStats: async () => {
        const { data } = await api.get('/dashboard/stats');
        return data;
    },
};

export default dashboardService;
