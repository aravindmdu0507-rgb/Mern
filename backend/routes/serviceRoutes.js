import express from 'express';
import {
    getServiceTypes,
    createServiceType,
    createAppointment,
    getAppointments,
    getMyAppointments,
    updateAppointment,
} from '../controllers/serviceController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isServiceManager, isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Service Types
router.route('/types')
    .get(getServiceTypes)
    .post(protect, isAdmin, createServiceType);

// Appointments
router.route('/appointments')
    .get(protect, isServiceManager, getAppointments)
    .post(protect, createAppointment);

router.get('/appointments/my', protect, getMyAppointments);

router.route('/appointments/:id')
    .put(protect, isServiceManager, updateAppointment);

export default router;
