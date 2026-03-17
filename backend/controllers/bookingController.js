import Booking from '../models/Booking.js';
import Vehicle from '../models/Vehicle.js';
import User from '../models/User.js';
import { sendBookingConfirmationEmail } from '../utils/sendEmail.js';
import { generateInvoiceNumber, generateInvoiceHTML } from '../utils/invoice.js';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private/Customer
export const createBooking = async (req, res) => {
    try {
        const {
            vehicleId,
            pickupDate,
            dropoffDate,
            pickupLocation,
            dropoffLocation,
            extras,
            driverDetails,
            paymentMethod,
        } = req.body;

        const vehicle = await Vehicle.findById(vehicleId);

        if (!vehicle) {
            res.status(404);
            throw new Error('Vehicle not found');
        }

        if (vehicle.status !== 'available') {
            res.status(400);
            throw new Error('Vehicle is not available');
        }

        // Check availability for dates
        const existingBooking = await Booking.findOne({
            vehicle: vehicleId,
            status: { $in: ['confirmed', 'active'] },
            $or: [
                {
                    pickupDate: { $lte: new Date(dropoffDate) },
                    dropoffDate: { $gte: new Date(pickupDate) },
                },
            ],
        });

        if (existingBooking) {
            res.status(400);
            throw new Error('Vehicle is already booked for these dates');
        }

        const start = new Date(pickupDate);
        const end = new Date(dropoffDate);
        const diffTime = Math.abs(end - start);
        const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

        let totalAmount = vehicle.pricePerDay * totalDays;

        // Add extras cost
        if (extras?.insurance) totalAmount += 15 * totalDays;
        if (extras?.gps) totalAmount += 5 * totalDays;
        if (extras?.childSeat) totalAmount += 10 * totalDays;

        const subtotal = totalAmount;
        const taxes = totalAmount * 0.10; // 10% tax
        totalAmount += taxes;

        const booking = new Booking({
            user: req.user._id,
            vehicle: vehicleId,
            pickupDate,
            dropoffDate,
            pickupLocation,
            dropoffLocation,
            totalDays,
            pricePerDay: vehicle.pricePerDay,
            subtotal,
            taxes,
            totalAmount,
            extras,
            driverDetails,
            paymentMethod,
            invoiceNumber: generateInvoiceNumber(),
            status: 'pending', // Pending until payment
        });

        const createdBooking = await booking.save();

        // If payment method is cash, we might confirm immediately or wait for admin
        // For now, let's auto-confirm for demo purposes if not using Stripe
        if (paymentMethod === 'cash') {
            createdBooking.status = 'confirmed';
            await createdBooking.save();

            // Send confirmation email
            const user = await User.findById(req.user._id);
            sendBookingConfirmationEmail(user, createdBooking, vehicle).catch(console.error);
        }

        res.status(201).json(createdBooking);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all bookings (Admin)
// @route   GET /api/bookings
// @access  Private/Admin
export const getAllBookings = async (req, res) => {
    try {
        const pageSize = 20;
        const page = Number(req.query.pageNumber) || 1;

        // Filter logic
        const filter = {};
        if (req.query.status) filter.status = req.query.status;

        const count = await Booking.countDocuments(filter);
        const bookings = await Booking.find(filter)
            .populate('user', 'name email')
            .populate('vehicle', 'make model year licensePlate')
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .sort({ createdAt: -1 });

        res.json({
            bookings,
            page,
            pages: Math.ceil(count / pageSize),
            total: count
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get my bookings
// @route   GET /api/bookings/my
// @access  Private/Customer
export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('vehicle', 'make model year images')
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
export const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('user', 'name email phone address')
            .populate('vehicle');

        if (booking) {
            // Check if user is owner or admin
            if (req.user.role !== 'admin' && booking.user._id.toString() !== req.user._id.toString()) {
                res.status(403);
                throw new Error('Not authorized to view this booking');
            }
            res.json(booking);
        } else {
            res.status(404);
            throw new Error('Booking not found');
        }
    } catch (error) {
        res.status(404).json({ success: false, message: error.message });
    }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private/Admin
export const updateBookingStatus = async (req, res) => {
    try {
        const { status, paymentStatus } = req.body;
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            res.status(404);
            throw new Error('Booking not found');
        }

        if (status) booking.status = status;
        if (paymentStatus) booking.paymentStatus = paymentStatus;

        // Update vehicle status based on booking
        if (status === 'active') {
            await Vehicle.findByIdAndUpdate(booking.vehicle, { status: 'rented' });
        } else if (status === 'completed') {
            await Vehicle.findByIdAndUpdate(booking.vehicle, {
                status: 'available',
                $inc: { totalRentals: 1, totalRevenue: booking.totalAmount }
            });
        } else if (status === 'cancelled') {
            // Ensure vehicle is free
            await Vehicle.findByIdAndUpdate(booking.vehicle, { status: 'available' });
        }

        const updatedBooking = await booking.save();
        res.json(updatedBooking);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get Invoice
// @route   GET /api/bookings/:id/invoice
// @access  Private
export const getInvoice = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('user')
            .populate('vehicle');

        if (!booking) {
            res.status(404);
            throw new Error('Booking not found');
        }

        if (req.user.role !== 'admin' && booking.user._id.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error('Not authorized');
        }

        const invoiceHTML = generateInvoiceHTML(booking, booking.user, booking.vehicle);
        res.send(invoiceHTML);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
