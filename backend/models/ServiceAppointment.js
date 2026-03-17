import mongoose from 'mongoose';

const serviceAppointmentSchema = new mongoose.Schema(
    {
        appointmentNumber: {
            type: String,
            unique: true,
        },
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Customer is required'],
        },
        vehicle: {
            make: {
                type: String,
                required: [true, 'Vehicle make is required'],
            },
            model: {
                type: String,
                required: [true, 'Vehicle model is required'],
            },
            year: {
                type: Number,
                required: [true, 'Vehicle year is required'],
            },
            licensePlate: {
                type: String,
                required: [true, 'License plate is required'],
            },
            color: String,
            isFleetVehicle: {
                type: Boolean,
                default: false,
            },
            fleetVehicleId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Vehicle',
            },
        },
        serviceType: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ServiceType',
            required: [true, 'Service type is required'],
        },
        technician: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        appointmentDate: {
            type: Date,
            required: [true, 'Appointment date is required'],
        },
        appointmentTime: {
            type: String,
            required: [true, 'Appointment time is required'],
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'],
            default: 'pending',
        },
        priority: {
            type: String,
            enum: ['low', 'normal', 'high', 'urgent'],
            default: 'normal',
        },
        estimatedCost: {
            type: Number,
            min: 0,
        },
        finalCost: {
            type: Number,
            min: 0,
        },
        laborCost: {
            type: Number,
            default: 0,
        },
        partsCost: {
            type: Number,
            default: 0,
        },
        partsUsed: [
            {
                name: String,
                quantity: Number,
                unitPrice: Number,
            },
        ],
        customerNotes: {
            type: String,
            maxlength: [500, 'Notes cannot exceed 500 characters'],
        },
        technicianNotes: {
            type: String,
            maxlength: [1000, 'Notes cannot exceed 1000 characters'],
        },
        diagnosis: String,
        workPerformed: String,
        startedAt: Date,
        completedAt: Date,
        paymentStatus: {
            type: String,
            enum: ['pending', 'paid', 'partial'],
            default: 'pending',
        },
        invoiceNumber: String,
    },
    {
        timestamps: true,
    }
);

// Generate appointment number before saving
serviceAppointmentSchema.pre('save', async function (next) {
    if (!this.appointmentNumber) {
        const date = new Date();
        const prefix = 'SVC';
        const year = date.getFullYear().toString().slice(-2);
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const random = Math.floor(1000 + Math.random() * 9000);
        this.appointmentNumber = `${prefix}${year}${month}${random}`;
    }
    next();
});

// Index for queries
serviceAppointmentSchema.index({ customer: 1, status: 1 });
serviceAppointmentSchema.index({ technician: 1, appointmentDate: 1 });
serviceAppointmentSchema.index({ status: 1, appointmentDate: 1 });

const ServiceAppointment = mongoose.model('ServiceAppointment', serviceAppointmentSchema);

export default ServiceAppointment;
