import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import vehicleService from '../../services/vehicleService';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { Spinner } from '../../components/ui/Loader';
import './Admin.css';

const VehicleManagement = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [formLoading, setFormLoading] = useState(false);

    const [formData, setFormData] = useState({
        make: '', model: '', year: '', category: '', fuelType: '',
        transmission: '', seats: '', pricePerDay: '', licensePlate: '',
        color: '', mileage: '', description: '',
    });

    const categories = ['Sedan', 'SUV', 'Luxury', 'Compact', 'Van', 'Sports', 'Convertible'];
    const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
    const transmissions = ['Automatic', 'Manual'];

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        setLoading(true);
        try {
            const data = await vehicleService.getVehicles();
            setVehicles(data.vehicles || []);
        } catch (error) {
            // Demo data
            setVehicles([
                { _id: '1', make: 'Toyota', model: 'Camry', year: 2024, category: 'Sedan', fuelType: 'Petrol', transmission: 'Automatic', pricePerDay: 75, seats: 5, status: 'available', licensePlate: 'ABC123' },
                { _id: '2', make: 'BMW', model: 'X5', year: 2023, category: 'SUV', fuelType: 'Diesel', transmission: 'Automatic', pricePerDay: 150, seats: 7, status: 'rented', licensePlate: 'XYZ789' },
                { _id: '3', make: 'Mercedes', model: 'S-Class', year: 2024, category: 'Luxury', fuelType: 'Hybrid', transmission: 'Automatic', pricePerDay: 250, seats: 5, status: 'available', licensePlate: 'LUX001' },
                { _id: '4', make: 'Tesla', model: 'Model 3', year: 2024, category: 'Sedan', fuelType: 'Electric', transmission: 'Automatic', pricePerDay: 120, seats: 5, status: 'maintenance', licensePlate: 'EV2024' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (vehicle = null) => {
        if (vehicle) {
            setEditingVehicle(vehicle);
            setFormData({
                make: vehicle.make, model: vehicle.model, year: vehicle.year,
                category: vehicle.category, fuelType: vehicle.fuelType,
                transmission: vehicle.transmission, seats: vehicle.seats,
                pricePerDay: vehicle.pricePerDay, licensePlate: vehicle.licensePlate,
                color: vehicle.color || '', mileage: vehicle.mileage || '',
                description: vehicle.description || '',
            });
        } else {
            setEditingVehicle(null);
            setFormData({
                make: '', model: '', year: '', category: '', fuelType: '',
                transmission: '', seats: '', pricePerDay: '', licensePlate: '',
                color: '', mileage: '', description: '',
            });
        }
        setModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        try {
            if (editingVehicle) {
                await vehicleService.updateVehicle(editingVehicle._id, formData);
                toast.success('Vehicle updated successfully!');
            } else {
                await vehicleService.createVehicle(formData);
                toast.success('Vehicle created successfully!');
            }
            setModalOpen(false);
            fetchVehicles();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this vehicle?')) return;
        try {
            await vehicleService.deleteVehicle(id);
            toast.success('Vehicle deleted');
            fetchVehicles();
        } catch (error) {
            toast.error('Failed to delete vehicle');
        }
    };

    const getStatusBadge = (status) => {
        const variants = { available: 'success', rented: 'warning', maintenance: 'danger' };
        return <Badge variant={variants[status]} dot>{status}</Badge>;
    };

    const filteredVehicles = vehicles.filter(v =>
        `${v.make} ${v.model} ${v.licensePlate}`.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return <div className="loading-container"><Spinner size="lg" /></div>;
    }

    return (
        <div className="admin-vehicles">
            <div className="admin-page-header">
                <h1>Vehicle Management</h1>
                <Button icon={<FiPlus />} onClick={() => handleOpenModal()}>
                    Add Vehicle
                </Button>
            </div>

            {/* Search */}
            <div className="search-bar">
                <FiSearch />
                <input
                    type="text"
                    placeholder="Search vehicles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Vehicles Table */}
            <Card padding="none">
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Vehicle</th>
                                <th>Category</th>
                                <th>Fuel</th>
                                <th>Price/Day</th>
                                <th>Status</th>
                                <th>License</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredVehicles.map((vehicle) => (
                                <tr key={vehicle._id}>
                                    <td>
                                        <strong>{vehicle.year} {vehicle.make} {vehicle.model}</strong>
                                    </td>
                                    <td>{vehicle.category}</td>
                                    <td>{vehicle.fuelType}</td>
                                    <td className="amount">${vehicle.pricePerDay}</td>
                                    <td>{getStatusBadge(vehicle.status)}</td>
                                    <td>{vehicle.licensePlate}</td>
                                    <td>
                                        <div className="table-actions">
                                            <button onClick={() => handleOpenModal(vehicle)}><FiEdit2 /></button>
                                            <button className="delete" onClick={() => handleDelete(vehicle._id)}><FiTrash2 /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Vehicle Modal */}
            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title={editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
                size="lg"
            >
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <Input label="Make" value={formData.make} onChange={(e) => setFormData({ ...formData, make: e.target.value })} required />
                        <Input label="Model" value={formData.model} onChange={(e) => setFormData({ ...formData, model: e.target.value })} required />
                        <Input label="Year" type="number" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} required />
                        <div className="input-wrapper input-full">
                            <label className="input-label">Category</label>
                            <select className="input-field" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required>
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="input-wrapper input-full">
                            <label className="input-label">Fuel Type</label>
                            <select className="input-field" value={formData.fuelType} onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })} required>
                                <option value="">Select Fuel Type</option>
                                {fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
                            </select>
                        </div>
                        <div className="input-wrapper input-full">
                            <label className="input-label">Transmission</label>
                            <select className="input-field" value={formData.transmission} onChange={(e) => setFormData({ ...formData, transmission: e.target.value })} required>
                                <option value="">Select Transmission</option>
                                {transmissions.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                        <Input label="Seats" type="number" value={formData.seats} onChange={(e) => setFormData({ ...formData, seats: e.target.value })} required />
                        <Input label="Price/Day ($)" type="number" value={formData.pricePerDay} onChange={(e) => setFormData({ ...formData, pricePerDay: e.target.value })} required />
                        <Input label="License Plate" value={formData.licensePlate} onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })} required />
                        <Input label="Color" value={formData.color} onChange={(e) => setFormData({ ...formData, color: e.target.value })} />
                        <Input label="Mileage" type="number" value={formData.mileage} onChange={(e) => setFormData({ ...formData, mileage: e.target.value })} />
                    </div>
                    <div className="form-grid full" style={{ marginTop: '1rem' }}>
                        <Input label="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                    </div>
                    <div className="modal-actions" style={{ marginTop: '1.5rem' }}>
                        <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button type="submit" loading={formLoading}>{editingVehicle ? 'Update Vehicle' : 'Add Vehicle'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default VehicleManagement;
