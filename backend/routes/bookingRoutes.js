import express from 'express';
import {
    createBooking,
    getAllBookings,
    getMyBookings,
    getBookingById,
    updateBookingStatus,
    getInvoice,
} from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect); // All booking routes require auth

router.route('/')
    .post(createBooking)
    .get(isAdmin, getAllBookings);

router.get('/my', getMyBookings);

router.route('/:id')
    .get(getBookingById)
    .put(isAdmin, updateBookingStatus);

router.get('/:id/invoice', getInvoice);

export default router;
