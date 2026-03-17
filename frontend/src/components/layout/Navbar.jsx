import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut, FiSettings, FiGrid, FiBookOpen } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        setUserMenuOpen(false);
    };

    const navLinks = [
        { to: '/', label: 'Home' },
        { to: '/vehicles', label: 'Vehicles' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">🚗</span>
                    <span className="logo-text">AutoFleet<span className="gradient-text">Pro</span></span>
                </Link>

                {/* Desktop Navigation */}
                <div className="navbar-links">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </div>

                {/* Right Side */}
                <div className="navbar-right">
                    {user ? (
                        <div className="user-menu-wrapper">
                            <button
                                className="user-menu-trigger"
                                onClick={() => setUserMenuOpen(!userMenuOpen)}
                            >
                                <div className="user-avatar">
                                    {user.avatar ? (
                                        <img src={user.avatar} alt={user.name} />
                                    ) : (
                                        <span>{user.name.charAt(0).toUpperCase()}</span>
                                    )}
                                </div>
                                <span className="user-name">{user.name}</span>
                            </button>

                            {userMenuOpen && (
                                <div className="user-menu">
                                    {isAdmin && (
                                        <Link to="/admin" className="user-menu-item" onClick={() => setUserMenuOpen(false)}>
                                            <FiGrid /> Dashboard
                                        </Link>
                                    )}
                                    <Link to="/my-bookings" className="user-menu-item" onClick={() => setUserMenuOpen(false)}>
                                        <FiBookOpen /> My Bookings
                                    </Link>
                                    <Link to="/profile" className="user-menu-item" onClick={() => setUserMenuOpen(false)}>
                                        <FiSettings /> Profile
                                    </Link>
                                    <button className="user-menu-item logout" onClick={handleLogout}>
                                        <FiLogOut /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="auth-buttons">
                            <Link to="/login" className="btn btn-ghost">Login</Link>
                            <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
                        </div>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <FiX /> : <FiMenu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="mobile-menu">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    {!user && (
                        <>
                            <Link to="/login" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                                Login
                            </Link>
                            <Link to="/register" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
                                Register
                            </Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
