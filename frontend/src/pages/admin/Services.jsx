import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FiPlus, FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';
import api from '../../services/api';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import { Spinner } from '../../components/ui/Loader';
import './Admin.css';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [formLoading, setFormLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '', description: '', estimatedDuration: '', basePrice: '',
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/services/types');
            setServices(Array.isArray(data) ? data : (data.services || []));
        } catch (error) {
            // Demo data
            setServices([
                { _id: '1', name: 'Oil Change', description: 'Full synthetic oil change with filter replacement', estimatedDuration: 45, basePrice: 75 },
                { _id: '2', name: 'Tire Rotation', description: 'Rotate all four tires for even wear', estimatedDuration: 30, basePrice: 40 },
                { _id: '3', name: 'Brake Inspection', description: 'Complete brake system inspection and pad check', estimatedDuration: 60, basePrice: 50 },
                { _id: '4', name: 'Full Detailing', description: 'Interior and exterior detailing service', estimatedDuration: 180, basePrice: 200 },
                { _id: '5', name: 'Engine Diagnostics', description: 'Comprehensive engine diagnostic scan', estimatedDuration: 45, basePrice: 95 },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (service = null) => {
        if (service) {
            setEditingService(service);
            setFormData({
                name: service.name, description: service.description,
                estimatedDuration: service.estimatedDuration, basePrice: service.basePrice,
            });
        } else {
            setEditingService(null);
            setFormData({ name: '', description: '', estimatedDuration: '', basePrice: '' });
        }
        setModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        try {
            if (editingService) {
                await api.put(`/services/types/${editingService._id}`, formData);
                toast.success('Service updated!');
            } else {
                await api.post('/services/types', formData);
                toast.success('Service created!');
            }
            setModalOpen(false);
            fetchServices();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        } finally {
            setFormLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this service type?')) return;
        try {
            await api.delete(`/services/types/${id}`);
            toast.success('Service deleted');
            fetchServices();
        } catch (error) {
            toast.error('Failed to delete');
        }
    };

    const formatDuration = (minutes) => {
        if (minutes < 60) return `${minutes} min`;
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    };

    if (loading) {
        return <div className="loading-container"><Spinner size="lg" /></div>;
    }

    return (
        <div className="admin-services">
            <div className="admin-page-header">
                <h1>Service Types</h1>
                <Button icon={<FiPlus />} onClick={() => handleOpenModal()}>Add Service</Button>
            </div>

            {/* Services Grid */}
            <div className="services-grid">
                {services.map((service) => (
                    <Card key={service._id} className="service-card" padding="lg">
                        <div className="service-header">
                            <h3>{service.name}</h3>
                            <div className="service-actions">
                                <button onClick={() => handleOpenModal(service)}><FiEdit2 /></button>
                                <button className="delete" onClick={() => handleDelete(service._id)}><FiTrash2 /></button>
                            </div>
                        </div>
                        <p className="service-description">{service.description}</p>
                        <div className="service-meta">
                            <span className="duration"><FiClock /> {formatDuration(service.estimatedDuration)}</span>
                            <span className="price">${service.basePrice}</span>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Modal */}
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingService ? 'Edit Service' : 'Add Service'}>
                <form onSubmit={handleSubmit}>
                    <Input label="Service Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                    <div style={{ marginTop: '1rem' }}>
                        <Input label="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required />
                    </div>
                    <div className="form-grid" style={{ marginTop: '1rem' }}>
                        <Input label="Duration (minutes)" type="number" value={formData.estimatedDuration} onChange={(e) => setFormData({ ...formData, estimatedDuration: e.target.value })} required />
                        <Input label="Base Price ($)" type="number" value={formData.basePrice} onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })} required />
                    </div>
                    <div className="modal-actions" style={{ marginTop: '1.5rem' }}>
                        <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button type="submit" loading={formLoading}>{editingService ? 'Update' : 'Create'}</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Services;
