import api from './api';

export const authService = {
    // Register new user
    register: async (userData) => {
        const { data } = await api.post('/auth/register', userData);
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('refreshToken', data.refreshToken);
            localStorage.setItem('user', JSON.stringify(data.user));
        }
        return data;
    },

    // Login user
    login: async (credentials) => {
        const { data } = await api.post('/auth/login', credentials);
        if (data.success) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('refreshToken', data.refreshToken);
            localStorage.setItem('user', JSON.stringify(data.user));
        }
        return data;
    },

    // Logout user
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
    },

    // Get current user profile
    getProfile: async () => {
        const { data } = await api.get('/auth/profile');
        return data;
    },

    // Update user profile
    updateProfile: async (profileData) => {
        const { data } = await api.put('/auth/profile', profileData);
        if (data.success) {
            localStorage.setItem('user', JSON.stringify(data.user));
        }
        return data;
    },

    // Forgot password
    forgotPassword: async (email) => {
        const { data } = await api.post('/auth/forgot-password', { email });
        return data;
    },

    // Reset password
    resetPassword: async (token, password) => {
        const { data } = await api.post(`/auth/reset-password/${token}`, { password });
        return data;
    },

    // Get stored user
    getStoredUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    // Check if authenticated
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },
};

export default authService;
