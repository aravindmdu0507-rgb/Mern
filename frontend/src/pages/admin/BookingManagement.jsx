import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { FiSearch, FiEye, FiCheck, FiX } from 'react-icons/fi';
import bookingService from '../../services/bookingService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { Spinner } from '../../components/ui/Loader';
import './Admin.css';

const BookingManagement = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [detailsModalOpen, setDetailsModalOpen] = useState(false);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        setLoading(true);
        try {
            const data = await bookingService.getBookings();
            setBookings(data.bookings || []);
        } catch (error) {
            // Demo data
            setBookings([
                { _id: '1', bookingNumber: 'BK240201', user: { name: 'John Doe', email: 'john@example.com' }, vehicle: { make: 'Toyota', model: 'Camry', year: 2024 }, pickupDate: '2024-02-15', dropoffDate: '2024-02-18', pickupLocation: 'City Center', dropoffLocation: 'Airport', status: 'confirmed', paymentStatus: 'paid', totalAmount: 247.5 },
                { _id: '2', bookingNumber: 'BK240202', user: { name: 'Jane Smith', email: 'jane@example.com' }, vehicle: { make: 'BMW', model: 'X5', year: 2023 }, pickupDate: '2024-02-10', dropoffDate: '2024-02-15', pickupLocation: 'Downtown', dropoffLocation: 'Downtown', status: 'active', paymentStatus: 'paid', totalAmount: 750 },
                { _id: '3', bookingNumber: 'BK240203', user: { name: 'Mike Johnson', email: 'mike@example.com' }, vehicle: { make: 'Tesla', model: 'Model 3', year: 2024 }, pickupDate: '2024-02-20', dropoffDate: '2024-02-22', pickupLocation: 'Airport', dropoffLocation: 'Hotel', status: 'pending', paymentStatus: 'pending', totalAmount: 264 },
                { _id: '4', bookingNumber: 'BK240204', user: { name: 'Sarah Williams', email: 'sarah@example.com' }, vehicle: { make: 'Mercedes', model: 'S-Class', year: 2024 }, pickupDate: '2024-01-25', dropoffDate: '2024-01-28', pickupLocation: 'Office', dropoffLocation: 'Office', status: 'completed', paymentStatus: 'paid', totalAmount: 825 },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            await bookingService.updateBookingStatus(id, newStatus);
            toast.success(`Booking ${newStatus}`);
            fetchBookings();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const getStatusBadge = (status) => {
        const variants = {
            pending: 'warning', confirmed: 'info', active: 'primary',
            completed: 'success', cancelled: 'danger',
        };
        return <Badge variant={variants[status]}>{status}</Badge>;
    };

    const getPaymentBadge = (status) => {
        const variants = { pending: 'warning', paid: 'success', refunded: 'info', partial: 'warning' };
        return <Badge variant={variants[status]}>{status}</Badge>;
    };

    const filteredBookings = bookings.filter(b => {
        const matchesSearch = b.bookingNumber.toLowerCase().includes(search.toLowerCase()) ||
            b.user?.name?.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const openDetails = (booking) => {
        setSelectedBooking(booking);
        setDetailsModalOpen(true);
    };

    if (loading) {
        return <div className="loading-container"><Spinner size="lg" /></div>;
    }

    return (
        <div className="admin-bookings">
            <div className="admin-page-header">
                <h1>Booking Management</h1>
            </div>

            {/* Filters */}
            <div className="filters-row">
                <div className="search-bar">
                    <FiSearch />
                    <input
                        type="text"
                        placeholder="Search bookings..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="status-filters">
                    {['all', 'pending', 'confirmed', 'active', 'completed', 'cancelled'].map(status => (
                        <button
                            key={status}
                            className={`filter-btn ${statusFilter === status ? 'active' : ''}`}
                            onClick={() => setStatusFilter(status)}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Bookings Table */}
            <Card padding="none">
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Booking #</th>
                                <th>Customer</th>
                                <th>Vehicle</th>
                                <th>Dates</th>
                                <th>Status</th>
                                <th>Payment</th>
                                <th>Total</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBookings.map((booking) => (
                                <tr key={booking._id}>
                                    <td className="booking-id">{booking.bookingNumber}</td>
                                    <td>{booking.user?.name}</td>
                                    <td>{booking.vehicle?.year} {booking.vehicle?.make} {booking.vehicle?.model}</td>
                                    <td className="date">
                                        {format(new Date(booking.pickupDate), 'MMM d')} - {format(new Date(booking.dropoffDate), 'MMM d, yyyy')}
                                    </td>
                                    <td>{getStatusBadge(booking.status)}</td>
                                    <td>{getPaymentBadge(booking.paymentStatus)}</td>
                                    <td className="amount">${booking.totalAmount?.toFixed(2)}</td>
                                    <td>
                                        <div className="table-actions">
                                            <button onClick={() => openDetails(booking)} title="View Details"><FiEye /></button>
                                            {booking.status === 'pending' && (
                                                <>
                                                    <button onClick={() => handleStatusUpdate(booking._id, 'confirmed')} title="Confirm"><FiCheck /></button>
                                                    <button className="delete" onClick={() => handleStatusUpdate(booking._id, 'cancelled')} title="Cancel"><FiX /></button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Details Modal */}
            <Modal
                isOpen={detailsModalOpen}
                onClose={() => setDetailsModalOpen(false)}
                title={`Booking ${selectedBooking?.bookingNumber}`}
                size="md"
            >
                {selectedBooking && (
                    <div className="booking-details">
                        <div className="detail-section">
                            <h4>Customer Info</h4>
                            <p><strong>Name:</strong> {selectedBooking.user?.name}</p>
                            <p><strong>Email:</strong> {selectedBooking.user?.email}</p>
                        </div>
                        <div className="detail-section">
                            <h4>Vehicle</h4>
                            <p>{selectedBooking.vehicle?.year} {selectedBooking.vehicle?.make} {selectedBooking.vehicle?.model}</p>
                        </div>
                        <div className="detail-section">
                            <h4>Booking Details</h4>
                            <p><strong>Pickup:</strong> {format(new Date(selectedBooking.pickupDate), 'MMM d, yyyy')} at {selectedBooking.pickupLocation}</p>
                            <p><strong>Drop-off:</strong> {format(new Date(selectedBooking.dropoffDate), 'MMM d, yyyy')} at {selectedBooking.dropoffLocation}</p>
                        </div>
                        <div className="detail-section">
                            <h4>Payment</h4>
                            <p><strong>Status:</strong> {getPaymentBadge(selectedBooking.paymentStatus)}</p>
                            <p><strong>Total:</strong> <span style={{ color: 'var(--success)', fontWeight: 700, fontSize: '1.25rem' }}>${selectedBooking.totalAmount?.toFixed(2)}</span></p>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default BookingManagement;
