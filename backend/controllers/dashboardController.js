import Vehicle from '../models/Vehicle.js';
import Booking from '../models/Booking.js';
import User from '../models/User.js';

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
    try {
        // Vehicle stats
        const totalVehicles = await Vehicle.countDocuments();
        const availableVehicles = await Vehicle.countDocuments({ status: 'available' });

        // Booking stats
        const totalBookings = await Booking.countDocuments();
        const activeBookings = await Booking.countDocuments({ status: { $in: ['confirmed', 'active'] } });

        // Revenue stats
        const revenueResult = await Booking.aggregate([
            { $match: { status: { $in: ['completed', 'active'] } } },
            { $group: { _id: null, total: { $sum: '$totalAmount' } } },
        ]);
        const totalRevenue = revenueResult[0]?.total || 0;

        // Monthly revenue (current month)
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const monthlyRevenueResult = await Booking.aggregate([
            {
                $match: {
                    status: { $in: ['completed', 'active'] },
                    createdAt: { $gte: startOfMonth },
                },
            },
            { $group: { _id: null, total: { $sum: '$totalAmount' } } },
        ]);
        const monthlyRevenue = monthlyRevenueResult[0]?.total || 0;

        // User stats
        const totalUsers = await User.countDocuments();
        const newUsersThisMonth = await User.countDocuments({
            createdAt: { $gte: startOfMonth },
        });

        // Recent bookings
        const recentBookings = await Booking.find()
            .populate('user', 'name email')
            .populate('vehicle', 'make model year licensePlate')
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            stats: {
                totalVehicles,
                availableVehicles,
                totalBookings,
                activeBookings,
                totalRevenue,
                monthlyRevenue,
                totalUsers,
                newUsersThisMonth,
            },
            recentBookings,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
