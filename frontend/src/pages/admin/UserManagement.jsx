import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { FiSearch, FiEdit2, FiTrash2, FiUserCheck, FiUserX } from 'react-icons/fi';
import api from '../../services/api';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Loader';
import './Admin.css';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/users');
            setUsers(data.users || []);
        } catch (error) {
            // Demo data
            setUsers([
                { _id: '1', name: 'John Doe', email: 'john@example.com', role: 'customer', phone: '+1234567890', isActive: true, createdAt: '2024-01-15' },
                { _id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'customer', phone: '+1234567891', isActive: true, createdAt: '2024-01-20' },
                { _id: '3', name: 'Admin User', email: 'admin@autofleet.com', role: 'admin', phone: '+1234567892', isActive: true, createdAt: '2024-01-01' },
                { _id: '4', name: 'Mike Johnson', email: 'mike@example.com', role: 'customer', phone: '+1234567893', isActive: false, createdAt: '2024-01-25' },
                { _id: '5', name: 'Service Manager', email: 'manager@autofleet.com', role: 'service_manager', phone: '+1234567894', isActive: true, createdAt: '2024-01-10' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleActive = async (userId, currentStatus) => {
        try {
            await api.put(`/users/${userId}`, { isActive: !currentStatus });
            toast.success(`User ${currentStatus ? 'deactivated' : 'activated'}`);
            fetchUsers();
        } catch (error) {
            toast.error('Failed to update user');
        }
    };

    const handleRoleChange = async (userId, newRole) => {
        try {
            await api.put(`/users/${userId}`, { role: newRole });
            toast.success('Role updated');
            fetchUsers();
        } catch (error) {
            toast.error('Failed to update role');
        }
    };

    const getRoleBadge = (role) => {
        const variants = { admin: 'danger', service_manager: 'warning', customer: 'info' };
        const labels = { admin: 'Admin', service_manager: 'Manager', customer: 'Customer' };
        return <Badge variant={variants[role]}>{labels[role]}</Badge>;
    };

    const filteredUsers = users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase());
        const matchesRole = roleFilter === 'all' || u.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    if (loading) {
        return <div className="loading-container"><Spinner size="lg" /></div>;
    }

    return (
        <div className="admin-users">
            <div className="admin-page-header">
                <h1>User Management</h1>
            </div>

            {/* Filters */}
            <div className="filters-row">
                <div className="search-bar">
                    <FiSearch />
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="status-filters">
                    {['all', 'customer', 'service_manager', 'admin'].map(role => (
                        <button
                            key={role}
                            className={`filter-btn ${roleFilter === role ? 'active' : ''}`}
                            onClick={() => setRoleFilter(role)}
                        >
                            {role === 'all' ? 'All' : role === 'service_manager' ? 'Manager' : role.charAt(0).toUpperCase() + role.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Users Table */}
            <Card padding="none">
                <div className="table-container">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Joined</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user._id}>
                                    <td><strong>{user.name}</strong></td>
                                    <td>{user.email}</td>
                                    <td>{user.phone || 'N/A'}</td>
                                    <td>{getRoleBadge(user.role)}</td>
                                    <td>
                                        <Badge variant={user.isActive ? 'success' : 'danger'} dot>
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </Badge>
                                    </td>
                                    <td className="date">{format(new Date(user.createdAt), 'MMM d, yyyy')}</td>
                                    <td>
                                        <div className="table-actions">
                                            <button
                                                onClick={() => handleToggleActive(user._id, user.isActive)}
                                                title={user.isActive ? 'Deactivate' : 'Activate'}
                                            >
                                                {user.isActive ? <FiUserX /> : <FiUserCheck />}
                                            </button>
                                            <select
                                                className="role-select"
                                                value={user.role}
                                                onChange={(e) => handleRoleChange(user._id, e.target.value)}
                                            >
                                                <option value="customer">Customer</option>
                                                <option value="service_manager">Manager</option>
                                                <option value="admin">Admin</option>
                                            </select>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default UserManagement;
