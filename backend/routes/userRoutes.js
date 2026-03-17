import express from 'express';
import { getUsers, updateUser, deleteUser } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { isAdmin } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect, isAdmin); // All user management routes require admin

router.route('/')
    .get(getUsers);

router.route('/:id')
    .put(updateUser)
    .delete(deleteUser);

export default router;
