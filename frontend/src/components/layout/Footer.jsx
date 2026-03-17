import { Link } from 'react-router-dom';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    {/* Brand */}
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <span className="logo-icon">🚗</span>
                            <span>AutoFleet<span className="gradient-text">Pro</span></span>
                        </Link>
                        <p className="footer-description">
                            Premium vehicle rental and fleet management solutions for modern businesses.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="social-link"><FiFacebook /></a>
                            <a href="#" className="social-link"><FiTwitter /></a>
                            <a href="#" className="social-link"><FiInstagram /></a>
                            <a href="#" className="social-link"><FiLinkedin /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4 className="footer-title">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/vehicles">Vehicles</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="footer-section">
                        <h4 className="footer-title">Services</h4>
                        <ul className="footer-links">
                            <li><a href="#">Vehicle Rental</a></li>
                            <li><a href="#">Fleet Management</a></li>
                            <li><a href="#">Corporate Leasing</a></li>
                            <li><a href="#">Maintenance</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-section">
                        <h4 className="footer-title">Contact Us</h4>
                        <ul className="footer-contact">
                            <li>
                                <FiMapPin />
                                <span>123 Fleet Street, City, Country</span>
                            </li>
                            <li>
                                <FiPhone />
                                <span>+1 234 567 890</span>
                            </li>
                            <li>
                                <FiMail />
                                <span>info@autofleetpro.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© {currentYear} AutoFleet Pro. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
