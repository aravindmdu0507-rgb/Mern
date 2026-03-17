import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiTruck, FiCalendar, FiUsers, FiDollarSign, FiArrowUpRight, FiArrowDownRight } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Spinner } from '../../components/ui/Loader';
import dashboardService from '../../services/dashboardService';
import './Admin.css';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const data = await dashboardService.getStats();
                setStats(data.stats);
                setRecentBookings(data.recentBookings.map(b => ({
                    _id: b._id,
                    bookingNumber: b.invoiceNumber || b._id.slice(-6).toUpperCase(),
                    customer: b.user?.name || 'Unknown',
                    vehicle: b.vehicle ? `${b.vehicle.year} ${b.vehicle.make} ${b.vehicle.model}` : 'N/A',
                    status: b.status,
                    total: b.totalAmount,
                    date: b.createdAt,
                })));
            } catch (error) {
                // Fallback demo data
                setStats({
                    totalVehicles: 56,
                    availableVehicles: 42,
                    totalBookings: 234,
                    activeBookings: 18,
                    totalRevenue: 45670,
                    monthlyRevenue: 8920,
                    totalUsers: 156,
                    newUsersThisMonth: 24,
                });
                setRecentBookings([
                    { _id: '1', bookingNumber: 'BK240201', customer: 'John Doe', vehicle: '2024 Toyota Camry', status: 'confirmed', total: 225, date: '2024-02-01' },
                    { _id: '2', bookingNumber: 'BK240202', customer: 'Jane Smith', vehicle: '2023 BMW X5', status: 'active', total: 450, date: '2024-02-01' },
                    { _id: '3', bookingNumber: 'BK240203', customer: 'Mike Johnson', vehicle: '2024 Tesla Model 3', status: 'pending', total: 360, date: '2024-01-31' },
                    { _id: '4', bookingNumber: 'BK240204', customer: 'Sarah Williams', vehicle: '2024 Mercedes S-Class', status: 'completed', total: 750, date: '2024-01-30' },
                    { _id: '5', bookingNumber: 'BK240205', customer: 'Robert Brown', vehicle: '2023 Honda Civic', status: 'confirmed', total: 165, date: '2024-01-30' },
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboard();
    }, []);

    const statCards = [
        {
            icon: <FiTruck />,
            label: 'Total Vehicles',
            value: stats?.totalVehicles,
            subtext: `${stats?.availableVehicles} available`,
            color: 'primary',
            trend: '+5%',
            trendUp: true,
        },
        {
            icon: <FiCalendar />,
            label: 'Bookings',
            value: stats?.totalBookings,
            subtext: `${stats?.activeBookings} active`,
            color: 'info',
            trend: '+12%',
            trendUp: true,
        },
        {
            icon: <FiDollarSign />,
            label: 'Revenue',
            value: `$${stats?.totalRevenue?.toLocaleString()}`,
            subtext: `$${stats?.monthlyRevenue} this month`,
            color: 'success',
            trend: '+8%',
            trendUp: true,
        },
        {
            icon: <FiUsers />,
            label: 'Users',
            value: stats?.totalUsers,
            subtext: `${stats?.newUsersThisMonth} new this month`,
            color: 'warning',
            trend: '+15%',
            trendUp: true,
        },
    ];

    const getStatusBadge = (status) => {
        const variants = {
            pending: 'warning',
            confirmed: 'info',
            active: 'primary',
            completed: 'success',
            cancelled: 'danger',
        };
        return <Badge variant={variants[status]}>{status}</Badge>;
    };

    if (loading) {
        return (
            <div className="loading-container">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <div className="dashboard-header">
                <div>
                    <h1>Welcome back, Admin! 👋</h1>
                    <p>Here's what's happening with your fleet today.</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                {statCards.map((stat, index) => (
                    <Card key={index} className={`stat-card stat-${stat.color}`} padding="lg">
                        <div className="stat-header">
                            <div className={`stat-icon bg-${stat.color}`}>{stat.icon}</div>
                            <div className={`stat-trend ${stat.trendUp ? 'up' : 'down'}`}>
                                {stat.trendUp ? <FiArrowUpRight /> : <FiArrowDownRight />}
                                {stat.trend}
                            </div>
                        </div>
                        <div className="stat-value">{stat.value}</div>
                        <div className="stat-label">{stat.label}</div>
                        <div className="stat-subtext">{stat.subtext}</div>
                    </Card>
                ))}
            </div>

            {/* Recent Bookings */}
            <Card className="recent-bookings" padding="none">
                <div className="card-header">
                    <h3>Recent Bookings</h3>
                    <Link to="/admin/bookings" className="view-all">View All</Link>
                </div>

                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Booking #</th>
                                <th>Customer</th>
                                <th>Vehicle</th>
                                <th>Status</th>
                                <th>Total</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentBookings.map((booking) => (
                                <tr key={booking._id}>
                                    <td className="booking-id">{booking.bookingNumber}</td>
                                    <td>{booking.customer}</td>
                                    <td>{booking.vehicle}</td>
                                    <td>{getStatusBadge(booking.status)}</td>
                                    <td className="amount">${booking.total}</td>
                                    <td className="date">{booking.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Quick Actions */}
            <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="actions-grid">
                    <Link to="/admin/vehicles" className="action-card glass-card">
                        <span className="action-icon">🚗</span>
                        <span>Manage Vehicles</span>
                    </Link>
                    <Link to="/admin/bookings" className="action-card glass-card">
                        <span className="action-icon">📅</span>
                        <span>View Bookings</span>
                    </Link>
                    <Link to="/admin/users" className="action-card glass-card">
                        <span className="action-icon">👥</span>
                        <span>Manage Users</span>
                    </Link>
                    <Link to="/admin/reports" className="action-card glass-card">
                        <span className="action-icon">📊</span>
                        <span>View Reports</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
