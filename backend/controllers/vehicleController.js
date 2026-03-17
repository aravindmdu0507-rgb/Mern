import Vehicle from '../models/Vehicle.js';
import fs from 'fs';
import path from 'path';

// @desc    Get all vehicles
// @route   GET /api/vehicles
// @access  Public
export const getVehicles = async (req, res) => {
    try {
        const pageSize = 12;
        const page = Number(req.query.pageNumber) || 1;

        // Build filter query
        const query = { status: 'available' };

        if (req.query.keyword) {
            query.$text = { $search: req.query.keyword };
        }

        if (req.query.category) {
            query.category = req.query.category;
        }

        if (req.query.minPrice || req.query.maxPrice) {
            query.pricePerDay = {};
            if (req.query.minPrice) query.pricePerDay.$gte = Number(req.query.minPrice);
            if (req.query.maxPrice) query.pricePerDay.$lte = Number(req.query.maxPrice);
        }

        // Include detailed filters if needed (transmission, fuelType)
        if (req.query.transmission) query.transmission = req.query.transmission;
        if (req.query.fuelType) query.fuelType = req.query.fuelType;

        const count = await Vehicle.countDocuments(query);
        const vehicles = await Vehicle.find(query)
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .sort({ createdAt: -1 });

        res.json({
            vehicles,
            page,
            pages: Math.ceil(count / pageSize),
            total: count
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get vehicle by ID
// @route   GET /api/vehicles/:id
// @access  Public
export const getVehicleById = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (vehicle) {
            res.json(vehicle);
        } else {
            res.status(404);
            throw new Error('Vehicle not found');
        }
    } catch (error) {
        res.status(404).json({ success: false, message: 'Vehicle not found' });
    }
};

// @desc    Create a vehicle
// @route   POST /api/vehicles
// @access  Private/Admin
export const createVehicle = async (req, res) => {
    try {
        const vehicle = new Vehicle({
            ...req.body,
            // Handle image paths if uploaded via separate endpoint or handle here if multipart/form-data
            // For now assuming images are uploaded separately or URLs provided
        });

        const createdVehicle = await vehicle.save();
        res.status(201).json(createdVehicle);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Update a vehicle
// @route   PUT /api/vehicles/:id
// @access  Private/Admin
export const updateVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (vehicle) {
            Object.assign(vehicle, req.body);
            const updatedVehicle = await vehicle.save();
            res.json(updatedVehicle);
        } else {
            res.status(404);
            throw new Error('Vehicle not found');
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Delete a vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private/Admin
export const deleteVehicle = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (vehicle) {
            await vehicle.deleteOne();
            res.json({ success: true, message: 'Vehicle removed' });
        } else {
            res.status(404);
            throw new Error('Vehicle not found');
        }
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Upload vehicle images
// @route   POST /api/vehicles/:id/images
// @access  Private/Admin
export const uploadVehicleImages = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);

        if (!vehicle) {
            res.status(404);
            throw new Error('Vehicle not found');
        }

        if (!req.files || req.files.length === 0) {
            res.status(400);
            throw new Error('No files uploaded');
        }

        const imageUrls = req.files.map(file => `/uploads/vehicles/${file.filename}`);

        vehicle.images.push(...imageUrls);
        await vehicle.save();

        res.json({
            success: true,
            images: vehicle.images
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
