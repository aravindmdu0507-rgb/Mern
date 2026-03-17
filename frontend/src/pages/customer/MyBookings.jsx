import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { FiCalendar, FiEye } from 'react-icons/fi';
import bookingService from '../../services/bookingService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { Spinner } from '../../components/ui/Loader';
import './Customer.css';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const data = await bookingService.getMyBookings();
            setBookings(data.bookings || []);
        } catch (error) {
            // Demo data
            setBookings([
                {
                    _id: '1',
                    bookingNumber: 'BK240101',
                    vehicle: { make: 'Toyota', model: 'Camry', year: 2024 },
                    pickupDate: new Date('2024-02-15'),
                    dropoffDate: new Date('2024-02-18'),
                    pickupLocation: 'City Center',
                    dropoffLocation: 'Airport',
                    status: 'confirmed',
                    paymentStatus: 'paid',
                    totalAmount: 247.5,
                },
                {
                    _id: '2',
                    bookingNumber: 'BK240102',
                    vehicle: { make: 'BMW', model: 'X5', year: 2023 },
                    pickupDate: new Date('2024-01-20'),
                    dropoffDate: new Date('2024-01-25'),
                    pickupLocation: 'Downtown',
                    dropoffLocation: 'Downtown',
                    status: 'completed',
                    paymentStatus: 'paid',
                    totalAmount: 825,
                },
                {
                    _id: '3',
                    bookingNumber: 'BK240103',
                    vehicle: { make: 'Tesla', model: 'Model 3', year: 2024 },
                    pickupDate: new Date('2024-03-01'),
                    dropoffDate: new Date('2024-03-03'),
                    pickupLocation: 'Airport',
                    dropoffLocation: 'Hotel Marriott',
                    status: 'pending',
                    paymentStatus: 'pending',
                    totalAmount: 264,
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            await bookingService.cancelBooking(id, 'Customer requested cancellation');
            toast.success('Booking cancelled');
            fetchBookings();
        } catch (error) {
            toast.error('Failed to cancel booking');
        }
    };

    const getStatusBadge = (status) => {
        const variants = {
            pending: 'warning',
            confirmed: 'info',
            active: 'primary',
            completed: 'success',
            cancelled: 'danger',
        };
        return <Badge variant={variants[status]} dot>{status}</Badge>;
    };

    const filteredBookings = bookings.filter((booking) => {
        if (filter === 'all') return true;
        return booking.status === filter;
    });

    if (loading) {
        return (
            <div className="customer-page">
                <div className="container">
                    <div className="loading-container">
                        <Spinner size="lg" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="customer-page">
            <div className="container">
                <div className="page-header">
                    <h1>My <span className="gradient-text">Bookings</span></h1>
                    <p>View and manage your vehicle rentals</p>
                </div>

                {/* Filters */}
                <div className="booking-filters">
                    {['all', 'pending', 'confirmed', 'active', 'completed', 'cancelled'].map((status) => (
                        <button
                            key={status}
                            className={`filter-btn ${filter === status ? 'active' : ''}`}
                            onClick={() => setFilter(status)}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Bookings List */}
                <div className="bookings-layout">
                    {filteredBookings.length === 0 ? (
                        <div className="empty-state">
                            <span className="empty-icon">📅</span>
                            <h3>No bookings found</h3>
                            <p>You haven't made any bookings yet.</p>
                            <Link to="/vehicles">
                                <Button>Browse Vehicles</Button>
                            </Link>
                        </div>
                    ) : (
                        filteredBookings.map((booking) => (
                            <Card key={booking._id} className="booking-item glass-card" padding="none">
                                <div className="booking-header">
                                    <div>
                                        <span className="booking-number">#{booking.bookingNumber}</span>
                                        <h3 className="booking-vehicle">
                                            {booking.vehicle?.year} {booking.vehicle?.make} {booking.vehicle?.model}
                                        </h3>
                                    </div>
                                    {getStatusBadge(booking.status)}
                                </div>

                                <div className="booking-dates">
                                    <div className="date-item">
                                        <span className="label">Pickup</span>
                                        <span className="value">
                                            <FiCalendar /> {format(new Date(booking.pickupDate), 'MMM d, yyyy')}
                                        </span>
                                        <span className="location">{booking.pickupLocation}</span>
                                    </div>
                                    <div className="date-item">
                                        <span className="label">Drop-off</span>
                                        <span className="value">
                                            <FiCalendar /> {format(new Date(booking.dropoffDate), 'MMM d, yyyy')}
                                        </span>
                                        <span className="location">{booking.dropoffLocation}</span>
                                    </div>
                                </div>

                                <div className="booking-footer">
                                    <div className="booking-total">
                                        <span className="amount">${booking.totalAmount?.toFixed(2)}</span>
                                        <span className="label">Total</span>
                                    </div>
                                    <div className="booking-actions">
                                        {booking.status === 'pending' && (
                                            <Button variant="danger" size="sm" onClick={() => handleCancel(booking._id)}>
                                                Cancel
                                            </Button>
                                        )}
                                        <Button variant="secondary" size="sm" icon={<FiEye />}>
                                            View Details
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyBookings;
