import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
    FiArrowLeft,
    FiCalendar,
    FiUsers,
    FiFolderPlus,
    FiSettings,
    FiMapPin,
    FiCheck,
} from 'react-icons/fi';
import vehicleService from '../services/vehicleService';
import bookingService from '../services/bookingService';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { Spinner } from '../components/ui/Loader';
import './VehicleDetails.css';

const VehicleDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();

    const [vehicle, setVehicle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingModal, setBookingModal] = useState(false);
    const [bookingLoading, setBookingLoading] = useState(false);

    const [bookingData, setBookingData] = useState({
        pickupDate: '',
        dropoffDate: '',
        pickupLocation: '',
        dropoffLocation: '',
    });

    useEffect(() => {
        fetchVehicle();
    }, [id]);

    const fetchVehicle = async () => {
        setLoading(true);
        try {
            const data = await vehicleService.getVehicleById(id);
            setVehicle(data.vehicle);
        } catch (error) {
            // Demo data fallback
            setVehicle({
                _id: id,
                make: 'BMW',
                model: 'X5',
                year: 2024,
                category: 'SUV',
                fuelType: 'Diesel',
                transmission: 'Automatic',
                pricePerDay: 150,
                seats: 7,
                mileage: 15000,
                color: 'Midnight Blue',
                status: 'available',
                features: ['GPS Navigation', 'Leather Seats', 'Sunroof', 'Bluetooth', 'Backup Camera', 'Heated Seats'],
                description: 'Experience luxury and performance with the BMW X5. This premium SUV offers spacious interiors, advanced technology, and exceptional driving dynamics perfect for family trips or business travel.',
                images: [],
            });
        } finally {
            setLoading(false);
        }
    };

    const calculateTotalDays = () => {
        if (!bookingData.pickupDate || !bookingData.dropoffDate) return 0;
        const pickup = new Date(bookingData.pickupDate);
        const dropoff = new Date(bookingData.dropoffDate);
        const diffTime = Math.abs(dropoff - pickup);
        const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return days || 1;
    };

    const calculateTotal = () => {
        const days = calculateTotalDays();
        const subtotal = days * (vehicle?.pricePerDay || 0);
        const tax = subtotal * 0.1; // 10% tax
        return { days, subtotal, tax, total: subtotal + tax };
    };

    const handleBooking = async () => {
        if (!isAuthenticated) {
            toast.info('Please login to book a vehicle');
            navigate('/login', { state: { from: `/vehicles/${id}` } });
            return;
        }

        if (!bookingData.pickupDate || !bookingData.dropoffDate || !bookingData.pickupLocation || !bookingData.dropoffLocation) {
            toast.error('Please fill in all booking details');
            return;
        }

        setBookingLoading(true);
        try {
            const { subtotal, tax, total } = calculateTotal();
            await bookingService.createBooking({
                vehicle: id,
                pickupDate: bookingData.pickupDate,
                dropoffDate: bookingData.dropoffDate,
                pickupLocation: bookingData.pickupLocation,
                dropoffLocation: bookingData.dropoffLocation,
                pricePerDay: vehicle.pricePerDay,
                subtotal,
                taxes: tax,
                totalAmount: total,
            });
            toast.success('Booking created successfully!');
            setBookingModal(false);
            navigate('/my-bookings');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Booking failed');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <Spinner size="lg" />
            </div>
        );
    }

    if (!vehicle) {
        return (
            <div className="not-found">
                <h2>Vehicle not found</h2>
                <Button onClick={() => navigate('/vehicles')}>Back to Vehicles</Button>
            </div>
        );
    }

    const { days, subtotal, tax, total } = calculateTotal();

    return (
        <div className="vehicle-details-page">
            <div className="container">
                {/* Breadcrumb */}
                <button className="back-button" onClick={() => navigate(-1)}>
                    <FiArrowLeft /> Back to Vehicles
                </button>

                <div className="details-layout">
                    {/* Main Content */}
                    <div className="details-main">
                        {/* Image Gallery */}
                        <div className="vehicle-gallery">
                            {vehicle.images?.[0] ? (
                                <img src={vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} />
                            ) : (
                                <div className="gallery-placeholder">
                                    <span>🚗</span>
                                </div>
                            )}
                        </div>

                        {/* Vehicle Info */}
                        <Card padding="lg">
                            <div className="vehicle-header">
                                <div>
                                    <Badge variant="primary">{vehicle.category}</Badge>
                                    <h1>{vehicle.year} {vehicle.make} {vehicle.model}</h1>
                                </div>
                                <Badge
                                    variant={vehicle.status === 'available' ? 'success' : 'warning'}
                                    size="lg"
                                    dot
                                >
                                    {vehicle.status}
                                </Badge>
                            </div>

                            <p className="vehicle-description">{vehicle.description}</p>

                            {/* Specifications */}
                            <div className="specs-section">
                                <h3>Specifications</h3>
                                <div className="specs-grid">
                                    <div className="spec-item">
                                        <span className="spec-icon">⛽</span>
                                        <span className="spec-label">Fuel Type</span>
                                        <span className="spec-value">{vehicle.fuelType}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="spec-icon">⚙️</span>
                                        <span className="spec-label">Transmission</span>
                                        <span className="spec-value">{vehicle.transmission}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="spec-icon">👥</span>
                                        <span className="spec-label">Seats</span>
                                        <span className="spec-value">{vehicle.seats}</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="spec-icon">📏</span>
                                        <span className="spec-label">Mileage</span>
                                        <span className="spec-value">{vehicle.mileage?.toLocaleString()} km</span>
                                    </div>
                                    <div className="spec-item">
                                        <span className="spec-icon">🎨</span>
                                        <span className="spec-label">Color</span>
                                        <span className="spec-value">{vehicle.color || 'N/A'}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Features */}
                            {vehicle.features?.length > 0 && (
                                <div className="features-section">
                                    <h3>Features</h3>
                                    <div className="features-list">
                                        {vehicle.features.map((feature, index) => (
                                            <div key={index} className="feature-item">
                                                <FiCheck /> {feature}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </Card>
                    </div>

                    {/* Sidebar - Booking Card */}
                    <div className="details-sidebar">
                        <Card className="booking-card" padding="lg">
                            <div className="price-display">
                                <span className="price">${vehicle.pricePerDay}</span>
                                <span className="per-day">/ day</span>
                            </div>

                            <div className="booking-form">
                                <div className="form-row">
                                    <Input
                                        label="Pickup Date"
                                        type="date"
                                        value={bookingData.pickupDate}
                                        onChange={(e) => setBookingData({ ...bookingData, pickupDate: e.target.value })}
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                </div>
                                <div className="form-row">
                                    <Input
                                        label="Drop-off Date"
                                        type="date"
                                        value={bookingData.dropoffDate}
                                        onChange={(e) => setBookingData({ ...bookingData, dropoffDate: e.target.value })}
                                        min={bookingData.pickupDate || new Date().toISOString().split('T')[0]}
                                    />
                                </div>
                            </div>

                            {days > 0 && (
                                <div className="price-breakdown">
                                    <div className="breakdown-item">
                                        <span>${vehicle.pricePerDay} × {days} days</span>
                                        <span>${subtotal}</span>
                                    </div>
                                    <div className="breakdown-item">
                                        <span>Taxes (10%)</span>
                                        <span>${tax.toFixed(2)}</span>
                                    </div>
                                    <div className="breakdown-total">
                                        <span>Total</span>
                                        <span>${total.toFixed(2)}</span>
                                    </div>
                                </div>
                            )}

                            <Button
                                fullWidth
                                size="lg"
                                disabled={vehicle.status !== 'available'}
                                onClick={() => setBookingModal(true)}
                            >
                                {vehicle.status === 'available' ? 'Book Now' : 'Not Available'}
                            </Button>

                            <p className="booking-note">Free cancellation up to 24 hours before pickup</p>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Booking Modal */}
            <Modal
                isOpen={bookingModal}
                onClose={() => setBookingModal(false)}
                title="Complete Your Booking"
                size="md"
            >
                <div className="modal-booking-form">
                    <div className="modal-vehicle-info">
                        <span className="modal-emoji">🚗</span>
                        <div>
                            <h4>{vehicle.year} {vehicle.make} {vehicle.model}</h4>
                            <p>${vehicle.pricePerDay}/day • {days} days = ${total.toFixed(2)}</p>
                        </div>
                    </div>

                    <Input
                        label="Pickup Location"
                        placeholder="Enter pickup address"
                        icon={<FiMapPin />}
                        value={bookingData.pickupLocation}
                        onChange={(e) => setBookingData({ ...bookingData, pickupLocation: e.target.value })}
                    />

                    <Input
                        label="Drop-off Location"
                        placeholder="Enter drop-off address"
                        icon={<FiMapPin />}
                        value={bookingData.dropoffLocation}
                        onChange={(e) => setBookingData({ ...bookingData, dropoffLocation: e.target.value })}
                    />

                    <div className="modal-dates">
                        <div>
                            <span className="label">Pickup</span>
                            <span className="value">{bookingData.pickupDate || 'Not selected'}</span>
                        </div>
                        <div>
                            <span className="label">Drop-off</span>
                            <span className="value">{bookingData.dropoffDate || 'Not selected'}</span>
                        </div>
                    </div>

                    <div className="modal-actions">
                        <Button variant="secondary" onClick={() => setBookingModal(false)}>
                            Cancel
                        </Button>
                        <Button loading={bookingLoading} onClick={handleBooking}>
                            Confirm Booking
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default VehicleDetails;
