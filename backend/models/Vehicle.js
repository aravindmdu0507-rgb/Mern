import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema(
    {
        make: {
            type: String,
            required: [true, 'Vehicle make is required'],
            trim: true,
        },
        model: {
            type: String,
            required: [true, 'Vehicle model is required'],
            trim: true,
        },
        year: {
            type: Number,
            required: [true, 'Vehicle year is required'],
            min: [1990, 'Year must be 1990 or later'],
            max: [new Date().getFullYear() + 1, 'Invalid year'],
        },
        mileage: {
            type: Number,
            default: 0,
            min: 0,
        },
        fuelType: {
            type: String,
            enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
            required: [true, 'Fuel type is required'],
        },
        transmission: {
            type: String,
            enum: ['Automatic', 'Manual'],
            required: [true, 'Transmission type is required'],
        },
        category: {
            type: String,
            enum: ['Sedan', 'SUV', 'Luxury', 'Compact', 'Van', 'Sports', 'Convertible'],
            required: [true, 'Vehicle category is required'],
        },
        seats: {
            type: Number,
            required: [true, 'Number of seats is required'],
            min: [2, 'Minimum 2 seats'],
            max: [15, 'Maximum 15 seats'],
        },
        pricePerDay: {
            type: Number,
            required: [true, 'Price per day is required'],
            min: [0, 'Price cannot be negative'],
        },
        images: [
            {
                type: String,
            },
        ],
        features: [
            {
                type: String,
            },
        ],
        status: {
            type: String,
            enum: ['available', 'rented', 'maintenance'],
            default: 'available',
        },
        licensePlate: {
            type: String,
            required: [true, 'License plate is required'],
            unique: true,
            uppercase: true,
            trim: true,
        },
        color: {
            type: String,
            trim: true,
        },
        vin: {
            type: String,
            trim: true,
        },
        description: {
            type: String,
            maxlength: [1000, 'Description cannot exceed 1000 characters'],
        },
        serviceHistory: [
            {
                date: {
                    type: Date,
                    default: Date.now,
                },
                type: {
                    type: String,
                    required: true,
                },
                description: String,
                cost: {
                    type: Number,
                    default: 0,
                },
                technician: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'User',
                },
            },
        ],
        lastServiceDate: Date,
        nextServiceDue: Date,
        totalRentals: {
            type: Number,
            default: 0,
        },
        totalRevenue: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

// Virtual for full vehicle name
vehicleSchema.virtual('fullName').get(function () {
    return `${this.year} ${this.make} ${this.model}`;
});

// Index for search
vehicleSchema.index({ make: 'text', model: 'text', category: 'text' });

const Vehicle = mongoose.model('Vehicle', vehicleSchema);

export default Vehicle;
