import ServiceAppointment from '../models/ServiceAppointment.js';
import ServiceType from '../models/ServiceType.js';
import User from '../models/User.js';

// --- SERVICE TYPES ---

// @desc    Get all service types
// @route   GET /api/services/types
// @access  Public
export const getServiceTypes = async (req, res) => {
    try {
        const serviceTypes = await ServiceType.find({ isActive: true });
        res.json(serviceTypes);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create service type
// @route   POST /api/services/types
// @access  Private/Admin
export const createServiceType = async (req, res) => {
    try {
        const serviceType = await ServiceType.create(req.body);
        res.status(201).json(serviceType);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// --- APPOINTMENTS ---

// @desc    Book service appointment
// @route   POST /api/services/appointments
// @access  Private/Customer
export const createAppointment = async (req, res) => {
    try {
        const { vehicle, serviceTypeId, appointmentDate, appointmentTime, notes } = req.body;

        const serviceType = await ServiceType.findById(serviceTypeId);
        if (!serviceType) {
            res.status(404);
            throw new Error('Service type not found');
        }

        // Basic conflict check
        const existing = await ServiceAppointment.findOne({
            appointmentDate,
            appointmentTime,
            status: { $in: ['pending', 'confirmed', 'in_progress'] }
        });

        // In a real app, check technician availability, but simplifed here:
        // if (existing) throw new Error('Time slot not available');

        const appointment = new ServiceAppointment({
            customer: req.user._id,
            vehicle,
            serviceType: serviceTypeId,
            appointmentDate,
            appointmentTime,
            customerNotes: notes,
            status: 'pending',
            estimatedCost: serviceType.basePrice,
        });

        const createdAppointment = await appointment.save();
        res.status(201).json(createdAppointment);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all appointments
// @route   GET /api/services/appointments
// @access  Private/ServiceManager
export const getAppointments = async (req, res) => {
    try {
        const filter = {};
        if (req.query.status) filter.status = req.query.status;
        if (req.params.date) filter.appointmentDate = req.params.date;

        const appointments = await ServiceAppointment.find(filter)
            .populate('customer', 'name email phone')
            .populate('serviceType')
            .populate('technician', 'name')
            .sort({ appointmentDate: 1 });

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get my appointments
// @route   GET /api/services/appointments/my
// @access  Private/Customer
export const getMyAppointments = async (req, res) => {
    try {
        const appointments = await ServiceAppointment.find({ customer: req.user._id })
            .populate('serviceType')
            .sort({ appointmentDate: -1 });

        res.json(appointments);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update appointment (Assign tech, update status)
// @route   PUT /api/services/appointments/:id
// @access  Private/ServiceManager
export const updateAppointment = async (req, res) => {
    try {
        const appointment = await ServiceAppointment.findById(req.params.id);

        if (!appointment) {
            res.status(404);
            throw new Error('Appointment not found');
        }

        Object.assign(appointment, req.body);

        // If completed and final cost not set, calculate it
        if (req.body.status === 'completed' && !req.body.finalCost) {
            const partsTotal = appointment.partsUsed?.reduce((acc, part) => acc + (part.unitPrice * part.quantity), 0) || 0;
            appointment.partsCost = partsTotal;
            appointment.finalCost = appointment.laborCost + partsTotal;
            appointment.completedAt = Date.now();
        }

        const updated = await appointment.save();
        res.json(updated);
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
