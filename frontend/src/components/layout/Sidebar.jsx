import { NavLink } from 'react-router-dom';
import {
    FiGrid,
    FiTruck,
    FiCalendar,
    FiUsers,
    FiTool,
    FiSettings,
    FiBarChart2,
    FiX,
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
    const menuItems = [
        { to: '/admin', icon: <FiGrid />, label: 'Dashboard', end: true },
        { to: '/admin/vehicles', icon: <FiTruck />, label: 'Vehicles' },
        { to: '/admin/bookings', icon: <FiCalendar />, label: 'Bookings' },
        { to: '/admin/users', icon: <FiUsers />, label: 'Users' },
        { to: '/admin/services', icon: <FiTool />, label: 'Services' },
        { to: '/admin/reports', icon: <FiBarChart2 />, label: 'Reports' },
        { to: '/admin/settings', icon: <FiSettings />, label: 'Settings' },
    ];

    return (
        <>
            {/* Backdrop for mobile */}
            {isOpen && <div className="sidebar-backdrop" onClick={onClose}></div>}

            <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-header">
                    <span className="sidebar-logo">🚗 AutoFleet<span className="gradient-text">Pro</span></span>
                    <button className="sidebar-close" onClick={onClose}>
                        <FiX />
                    </button>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                            onClick={onClose}
                        >
                            <span className="sidebar-icon">{item.icon}</span>
                            <span className="sidebar-label">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <p className="sidebar-footer-text">© 2024 AutoFleet Pro</p>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
