import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { FiArrowLeft, FiMapPin, FiCalendar, FiClock, FiDollarSign, FiFileText } from 'react-icons/fi';
import bookingService from '../../services/bookingService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import { Spinner } from '../../components/ui/Loader';
import './Customer.css';

const BookingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [cancelModalOpen, setCancelModalOpen] = useState(false);
    const [cancelReason, setCancelReason] = useState('');
    const [cancelLoading, setCancelLoading] = useState(false);

    useEffect(() => {
        fetchBooking();
    }, [id]);

    const fetchBooking = async () => {
        setLoading(true);
        try {
            const data = await bookingService.getBookingById(id);
            setBooking(data);
        } catch (error) {
            toast.error('Failed to load booking details');
            navigate('/my-bookings');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async () => {
        setCancelLoading(true);
        try {
            await bookingService.cancelBooking(id, cancelReason);
            toast.success('Booking cancelled successfully');
            setCancelModalOpen(false);
            fetchBooking();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to cancel booking');
        } finally {
            setCancelLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        const variants = {
            pending: 'warning', confirmed: 'info', active: 'primary',
            completed: 'success', cancelled: 'danger',
        };
        return <Badge variant={variants[status]}>{status}</Badge>;
    };

    const statusSteps = ['pending', 'confirmed', 'active', 'completed'];
    const currentStepIndex = statusSteps.indexOf(booking?.status);

    if (loading) {
        return <div className="loading-container"><Spinner size="lg" /></div>;
    }

    if (!booking) {
        return (
            <div className="booking-not-found">
                <h2>Booking not found</h2>
                <Link to="/my-bookings">Back to My Bookings</Link>
            </div>
        );
    }

    return (
        <div className="booking-details-page">
            <div className="details-header">
                <button className="back-btn" onClick={() => navigate('/my-bookings')}>
                    <FiArrowLeft /> Back to Bookings
                </button>
                <div className="header-info">
                    <h1>Booking #{booking.invoiceNumber || booking._id.slice(-6).toUpperCase()}</h1>
                    {getStatusBadge(booking.status)}
                </div>
            </div>

            {/* Status Timeline */}
            {booking.status !== 'cancelled' && (
                <Card className="status-timeline-card" padding="lg">
                    <h3>Booking Progress</h3>
                    <div className="status-timeline">
                        {statusSteps.map((step, index) => (
                            <div
                                key={step}
                                className={`timeline-step ${index <= currentStepIndex ? 'completed' : ''} ${index === currentStepIndex ? 'current' : ''}`}
                            >
                                <div className="step-dot" />
                                <span className="step-label">{step.charAt(0).toUpperCase() + step.slice(1)}</span>
                                {index < statusSteps.length - 1 && <div className="step-line" />}
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            <div className="details-grid">
                {/* Vehicle Info */}
                <Card className="detail-card" padding="lg">
                    <h3>🚗 Vehicle</h3>
                    {booking.vehicle ? (
                        <>
                            <p className="vehicle-name">
                                {booking.vehicle.year} {booking.vehicle.make} {booking.vehicle.model}
                            </p>
                            {booking.vehicle.licensePlate && (
                                <p className="vehicle-plate">Plate: {booking.vehicle.licensePlate}</p>
                            )}
                            {booking.vehicle.images?.[0] && (
                                <img
                                    src={booking.vehicle.images[0]}
                                    alt="Vehicle"
                                    className="vehicle-image"
                                />
                            )}
                        </>
                    ) : (
                        <p>Vehicle information unavailable</p>
                    )}
                </Card>

                {/* Dates & Locations */}
                <Card className="detail-card" padding="lg">
                    <h3><FiCalendar /> Trip Details</h3>
                    <div className="trip-info">
                        <div className="trip-point">
                            <FiMapPin className="pickup-icon" />
                            <div>
                                <span className="label">Pickup</span>
                                <span className="value">{format(new Date(booking.pickupDate), 'MMM d, yyyy')}</span>
                                <span className="location">{booking.pickupLocation || 'N/A'}</span>
                            </div>
                        </div>
                        <div className="trip-divider" />
                        <div className="trip-point">
                            <FiMapPin className="dropoff-icon" />
                            <div>
                                <span className="label">Drop-off</span>
                                <span className="value">{format(new Date(booking.dropoffDate), 'MMM d, yyyy')}</span>
                                <span className="location">{booking.dropoffLocation || 'N/A'}</span>
                            </div>
                        </div>
                    </div>
                    <div className="duration-info">
                        <FiClock />
                        <span>{booking.totalDays || 1} day{(booking.totalDays || 1) > 1 ? 's' : ''}</span>
                    </div>
                </Card>

                {/* Pricing */}
                <Card className="detail-card" padding="lg">
                    <h3><FiDollarSign /> Payment Summary</h3>
                    <div className="pricing-breakdown">
                        <div className="price-row">
                            <span>Daily Rate</span>
                            <span>${booking.pricePerDay?.toFixed(2) || 'N/A'}</span>
                        </div>
                        <div className="price-row">
                            <span>Duration</span>
                            <span>{booking.totalDays || 1} day(s)</span>
                        </div>
                        {booking.subtotal && (
                            <div className="price-row">
                                <span>Subtotal</span>
                                <span>${booking.subtotal.toFixed(2)}</span>
                            </div>
                        )}
                        {booking.taxes > 0 && (
                            <div className="price-row">
                                <span>Taxes</span>
                                <span>${booking.taxes.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="price-row total">
                            <span>Total</span>
                            <span>${booking.totalAmount?.toFixed(2)}</span>
                        </div>
                    </div>
                    <div className="payment-status">
                        <span>Payment Status: </span>
                        <Badge variant={booking.paymentStatus === 'paid' ? 'success' : 'warning'}>
                            {booking.paymentStatus || 'pending'}
                        </Badge>
                    </div>
                </Card>

                {/* Extras */}
                {booking.extras && (
                    <Card className="detail-card" padding="lg">
                        <h3>📋 Extras</h3>
                        <ul className="extras-list">
                            {booking.extras.insurance && <li>✅ Insurance Coverage</li>}
                            {booking.extras.gps && <li>✅ GPS Navigation</li>}
                            {booking.extras.childSeat && <li>✅ Child Seat</li>}
                            {!booking.extras.insurance && !booking.extras.gps && !booking.extras.childSeat && (
                                <li className="no-extras">No extras selected</li>
                            )}
                        </ul>
                    </Card>
                )}
            </div>

            {/* Actions */}
            <div className="booking-actions">
                {['pending', 'confirmed'].includes(booking.status) && (
                    <Button variant="danger" onClick={() => setCancelModalOpen(true)}>
                        Cancel Booking
                    </Button>
                )}
            </div>

            {/* Cancel Modal */}
            <Modal
                isOpen={cancelModalOpen}
                onClose={() => setCancelModalOpen(false)}
                title="Cancel Booking"
            >
                <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                    Are you sure you want to cancel this booking? This action cannot be undone.
                </p>
                <Input
                    label="Reason for cancellation"
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    placeholder="Optional: tell us why..."
                />
                <div className="modal-actions" style={{ marginTop: '1.5rem' }}>
                    <Button variant="secondary" onClick={() => setCancelModalOpen(false)}>
                        Keep Booking
                    </Button>
                    <Button variant="danger" onClick={handleCancel} loading={cancelLoading}>
                        Confirm Cancel
                    </Button>
                </div>
            </Modal>
        </div>
    );
};

export default BookingDetails;
