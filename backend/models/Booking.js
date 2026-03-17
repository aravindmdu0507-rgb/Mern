import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
    {
        bookingNumber: {
            type: String,
            unique: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required'],
        },
        vehicle: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Vehicle',
            required: [true, 'Vehicle is required'],
        },
        pickupDate: {
            type: Date,
            required: [true, 'Pickup date is required'],
        },
        dropoffDate: {
            type: Date,
            required: [true, 'Drop-off date is required'],
        },
        pickupLocation: {
            type: String,
            required: [true, 'Pickup location is required'],
            trim: true,
        },
        dropoffLocation: {
            type: String,
            required: [true, 'Drop-off location is required'],
            trim: true,
        },
        totalDays: {
            type: Number,
            min: 1,
        },
        pricePerDay: {
            type: Number,
            required: true,
        },
        subtotal: {
            type: Number,
            required: true,
        },
        taxes: {
            type: Number,
            default: 0,
        },
        additionalCharges: {
            type: Number,
            default: 0,
        },
        discount: {
            type: Number,
            default: 0,
        },
        totalAmount: {
            type: Number,
            required: [true, 'Total amount is required'],
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'active', 'completed', 'cancelled'],
            default: 'pending',
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'paid', 'refunded', 'partial'],
            default: 'pending',
        },
        paymentMethod: {
            type: String,
            enum: ['stripe', 'paypal', 'cash', 'card'],
        },
        paymentId: String,
        invoiceNumber: String,
        specialRequests: {
            type: String,
            maxlength: [500, 'Special requests cannot exceed 500 characters'],
        },
        extras: {
            gps: { type: Boolean, default: false },
            childSeat: { type: Boolean, default: false },
            insurance: { type: Boolean, default: false },
            additionalDriver: { type: Boolean, default: false },
        },
        driverDetails: {
            name: String,
            licenseNumber: String,
            phone: String,
        },
        actualPickupDate: Date,
        actualDropoffDate: Date,
        odometerAtPickup: Number,
        odometerAtDropoff: Number,
        fuelLevelAtPickup: String,
        fuelLevelAtDropoff: String,
        damageNotes: String,
        cancellationReason: String,
        cancelledAt: Date,
        cancelledBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    },
    {
        timestamps: true,
    }
);

// Generate booking number before saving
bookingSchema.pre('save', async function (next) {
    if (!this.bookingNumber) {
        const date = new Date();
        const prefix = 'BK';
        const year = date.getFullYear().toString().slice(-2);
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const random = Math.floor(1000 + Math.random() * 9000);
        this.bookingNumber = `${prefix}${year}${month}${random}`;
    }

    // Calculate total days
    if (this.pickupDate && this.dropoffDate) {
        const diffTime = Math.abs(this.dropoffDate - this.pickupDate);
        this.totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (this.totalDays === 0) this.totalDays = 1;
    }

    next();
});

// Index for queries
bookingSchema.index({ user: 1, status: 1 });
bookingSchema.index({ vehicle: 1, pickupDate: 1, dropoffDate: 1 });
bookingSchema.index({ bookingNumber: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
