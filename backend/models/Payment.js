import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
    {
        transactionId: {
            type: String,
            unique: true,
        },
        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking',
        },
        serviceAppointment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ServiceAppointment',
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User is required'],
        },
        amount: {
            type: Number,
            required: [true, 'Amount is required'],
            min: [0, 'Amount cannot be negative'],
        },
        currency: {
            type: String,
            default: 'USD',
        },
        method: {
            type: String,
            enum: ['stripe', 'paypal', 'cash', 'card', 'bank_transfer'],
            required: [true, 'Payment method is required'],
        },
        status: {
            type: String,
            enum: ['pending', 'processing', 'success', 'failed', 'refunded', 'cancelled'],
            default: 'pending',
        },
        paymentIntentId: String, // For Stripe
        paypalOrderId: String, // For PayPal
        receiptUrl: String,
        refundAmount: {
            type: Number,
            default: 0,
        },
        refundReason: String,
        refundedAt: Date,
        metadata: {
            type: Map,
            of: String,
        },
        description: String,
    },
    {
        timestamps: true,
    }
);

// Generate transaction ID before saving
paymentSchema.pre('save', async function (next) {
    if (!this.transactionId) {
        const date = new Date();
        const prefix = 'TXN';
        const timestamp = date.getTime().toString().slice(-8);
        const random = Math.floor(1000 + Math.random() * 9000);
        this.transactionId = `${prefix}${timestamp}${random}`;
    }
    next();
});

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
