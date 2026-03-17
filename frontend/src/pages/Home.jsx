import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiClock, FiDollarSign, FiMapPin, FiStar } from 'react-icons/fi';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import './Home.css';

const Home = () => {
    const features = [
        {
            icon: <FiShield />,
            title: 'Fully Insured',
            description: 'All vehicles come with comprehensive insurance coverage for peace of mind.',
        },
        {
            icon: <FiClock />,
            title: '24/7 Support',
            description: 'Round-the-clock customer support to assist you anytime, anywhere.',
        },
        {
            icon: <FiDollarSign />,
            title: 'Best Prices',
            description: 'Competitive rates with no hidden fees. Transparent pricing guaranteed.',
        },
        {
            icon: <FiMapPin />,
            title: 'Flexible Pickup',
            description: 'Multiple pickup locations and free delivery for premium bookings.',
        },
    ];

    const vehicleCategories = [
        { name: 'Sedan', image: '🚗', count: 15 },
        { name: 'SUV', image: '🚙', count: 12 },
        { name: 'Luxury', image: '🏎️', count: 8 },
        { name: 'Sports', image: '🏎️', count: 6 },
        { name: 'Van', image: '🚐', count: 5 },
        { name: 'Compact', image: '🚕', count: 10 },
    ];

    const testimonials = [
        {
            name: 'John Smith',
            role: 'Business Traveler',
            content: 'Exceptional service! The vehicle was spotless and the booking process was seamless.',
            rating: 5,
        },
        {
            name: 'Sarah Johnson',
            role: 'Family Trip',
            content: 'Perfect for our family vacation. The SUV was comfortable and well-maintained.',
            rating: 5,
        },
        {
            name: 'Mike Davis',
            role: 'Corporate Client',
            content: 'AutoFleet Pro has been our go-to for corporate rentals. Highly recommended!',
            rating: 5,
        },
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content container">
                    <div className="hero-text">
                        <span className="hero-badge">🚗 Premium Fleet Management</span>
                        <h1>
                            Drive Your Dreams with{' '}
                            <span className="gradient-text">AutoFleet Pro</span>
                        </h1>
                        <p>
                            Experience premium vehicle rentals with our diverse fleet of well-maintained cars.
                            From economy to luxury, we've got the perfect ride for every occasion.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/vehicles">
                                <Button size="lg" icon={<FiArrowRight />} iconPosition="right">
                                    Browse Vehicles
                                </Button>
                            </Link>
                            <Link to="/register">
                                <Button variant="outline" size="lg">
                                    Get Started
                                </Button>
                            </Link>
                        </div>

                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-value">500+</span>
                                <span className="stat-label">Vehicles</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">10K+</span>
                                <span className="stat-label">Happy Customers</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-value">50+</span>
                                <span className="stat-label">Locations</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual">
                        <div className="hero-car-wrapper">
                            <div className="hero-car-glow"></div>
                            <div className="hero-car">🚗</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Why Choose <span className="gradient-text">AutoFleet Pro</span></h2>
                        <p>We provide exceptional car rental experience with premium features</p>
                    </div>

                    <div className="features-grid grid grid-4">
                        {features.map((feature, index) => (
                            <Card key={index} className="feature-card" padding="lg">
                                <div className="feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>Browse by <span className="gradient-text">Category</span></h2>
                        <p>Find the perfect vehicle for your needs</p>
                    </div>

                    <div className="categories-grid grid grid-3">
                        {vehicleCategories.map((category, index) => (
                            <Link to={`/vehicles?category=${category.name}`} key={index}>
                                <Card className="category-card" padding="lg">
                                    <span className="category-icon">{category.image}</span>
                                    <h3>{category.name}</h3>
                                    <span className="category-count">{category.count} vehicles</span>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2>What Our <span className="gradient-text">Customers Say</span></h2>
                        <p>Read reviews from our satisfied customers</p>
                    </div>

                    <div className="testimonials-grid grid grid-3">
                        {testimonials.map((testimonial, index) => (
                            <Card key={index} className="testimonial-card" padding="lg">
                                <div className="testimonial-rating">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <FiStar key={i} className="star-filled" />
                                    ))}
                                </div>
                                <p className="testimonial-content">"{testimonial.content}"</p>
                                <div className="testimonial-author">
                                    <div className="author-avatar">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4>{testimonial.name}</h4>
                                        <span>{testimonial.role}</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-card glass-card">
                        <div className="cta-content">
                            <h2>Ready to Hit the Road?</h2>
                            <p>
                                Book your perfect vehicle today and enjoy premium service with
                                competitive prices. Your journey starts here!
                            </p>
                            <Link to="/vehicles">
                                <Button size="lg" icon={<FiArrowRight />} iconPosition="right">
                                    Book Now
                                </Button>
                            </Link>
                        </div>
                        <div className="cta-decoration">
                            <span className="cta-emoji">🚗</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
