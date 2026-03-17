import express from 'express';
import {
    getVehicles,
    getVehicleById,
    createVehicle,
    updateVehicle,
    deleteVehicle,
    uploadVehicleImages,
} from '../controllers/vehicleController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadVehicleImages as uploadMiddleware } from '../middleware/uploadMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getVehicles)
    .post(protect, isAdmin, createVehicle);

router.route('/:id')
    .get(getVehicleById)
    .put(protect, isAdmin, updateVehicle)
    .delete(protect, isAdmin, deleteVehicle);

router.route('/:id/images')
    .post(protect, isAdmin, uploadMiddleware, uploadVehicleImages);

export default router;
