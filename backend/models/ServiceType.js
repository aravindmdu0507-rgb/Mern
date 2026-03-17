import mongoose from 'mongoose';

const serviceTypeSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Service name is required'],
            trim: true,
            unique: true,
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            maxlength: [500, 'Description cannot exceed 500 characters'],
        },
        estimatedDuration: {
            type: Number, // in minutes
            required: [true, 'Estimated duration is required'],
            min: [15, 'Minimum duration is 15 minutes'],
        },
        basePrice: {
            type: Number,
            required: [true, 'Base price is required'],
            min: [0, 'Price cannot be negative'],
        },
        category: {
            type: String,
            enum: ['maintenance', 'repair', 'inspection', 'cleaning', 'upgrade'],
            required: [true, 'Service category is required'],
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        icon: {
            type: String,
            default: 'wrench',
        },
    },
    {
        timestamps: true,
    }
);

const ServiceType = mongoose.model('ServiceType', serviceTypeSchema);

export default ServiceType;
