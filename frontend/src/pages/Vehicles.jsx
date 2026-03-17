import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiFilter, FiGrid, FiList, FiSearch, FiX } from 'react-icons/fi';
import vehicleService from '../services/vehicleService';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { CardSkeleton } from '../components/ui/Loader';
import './Vehicles.css';

const Vehicles = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState('grid');
    const [showFilters, setShowFilters] = useState(false);

    const [filters, setFilters] = useState({
        category: searchParams.get('category') || '',
        fuelType: searchParams.get('fuelType') || '',
        transmission: searchParams.get('transmission') || '',
        minPrice: searchParams.get('minPrice') || '',
        maxPrice: searchParams.get('maxPrice') || '',
        search: searchParams.get('search') || '',
    });

    const categories = ['Sedan', 'SUV', 'Luxury', 'Compact', 'Van', 'Sports', 'Convertible'];
    const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
    const transmissions = ['Automatic', 'Manual'];

    useEffect(() => {
        fetchVehicles();
    }, [searchParams]);

    const fetchVehicles = async () => {
        setLoading(true);
        try {
            const params = {};
            if (filters.category) params.category = filters.category;
            if (filters.fuelType) params.fuelType = filters.fuelType;
            if (filters.transmission) params.transmission = filters.transmission;
            if (filters.minPrice) params.minPrice = filters.minPrice;
            if (filters.maxPrice) params.maxPrice = filters.maxPrice;
            if (filters.search) params.search = filters.search;

            const data = await vehicleService.getVehicles(params);
            setVehicles(data.vehicles || []);
        } catch (error) {
            console.error('Failed to fetch vehicles:', error);
            // Set demo data for UI preview
            setVehicles([
                { _id: '1', make: 'Toyota', model: 'Camry', year: 2024, category: 'Sedan', fuelType: 'Petrol', transmission: 'Automatic', pricePerDay: 75, seats: 5, status: 'available', images: [] },
                { _id: '2', make: 'BMW', model: 'X5', year: 2023, category: 'SUV', fuelType: 'Diesel', transmission: 'Automatic', pricePerDay: 150, seats: 7, status: 'available', images: [] },
                { _id: '3', make: 'Mercedes', model: 'S-Class', year: 2024, category: 'Luxury', fuelType: 'Hybrid', transmission: 'Automatic', pricePerDay: 250, seats: 5, status: 'available', images: [] },
                { _id: '4', make: 'Honda', model: 'Civic', year: 2024, category: 'Compact', fuelType: 'Petrol', transmission: 'Manual', pricePerDay: 55, seats: 5, status: 'available', images: [] },
                { _id: '5', make: 'Tesla', model: 'Model 3', year: 2024, category: 'Sedan', fuelType: 'Electric', transmission: 'Automatic', pricePerDay: 120, seats: 5, status: 'rented', images: [] },
                { _id: '6', make: 'Porsche', model: '911', year: 2023, category: 'Sports', fuelType: 'Petrol', transmission: 'Automatic', pricePerDay: 350, seats: 2, status: 'available', images: [] },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const applyFilters = () => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value) params.set(key, value);
        });
        setSearchParams(params);
        setShowFilters(false);
    };

    const clearFilters = () => {
        setFilters({
            category: '',
            fuelType: '',
            transmission: '',
            minPrice: '',
            maxPrice: '',
            search: '',
        });
        setSearchParams({});
    };

    const getStatusBadge = (status) => {
        const variants = {
            available: 'success',
            rented: 'warning',
            maintenance: 'danger',
        };
        return <Badge variant={variants[status]} dot>{status}</Badge>;
    };

    const getVehicleEmoji = (category) => {
        const emojis = {
            Sedan: '🚗',
            SUV: '🚙',
            Luxury: '🏎️',
            Sports: '🏎️',
            Compact: '🚕',
            Van: '🚐',
            Convertible: '🚗',
        };
        return emojis[category] || '🚗';
    };

    return (
        <div className="vehicles-page">
            <div className="container">
                {/* Page Header */}
                <div className="page-header">
                    <div>
                        <h1>Our <span className="gradient-text">Fleet</span></h1>
                        <p>Browse our wide selection of premium vehicles</p>
                    </div>
                    <div className="header-actions">
                        <Button
                            variant="secondary"
                            icon={<FiFilter />}
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            Filters
                        </Button>
                        <div className="view-toggle">
                            <button
                                className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                onClick={() => setViewMode('grid')}
                            >
                                <FiGrid />
                            </button>
                            <button
                                className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                                onClick={() => setViewMode('list')}
                            >
                                <FiList />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Filters Panel */}
                {showFilters && (
                    <div className="filters-panel glass-card">
                        <div className="filters-header">
                            <h3>Filter Vehicles</h3>
                            <button className="close-btn" onClick={() => setShowFilters(false)}>
                                <FiX />
                            </button>
                        </div>

                        <div className="filters-grid">
                            <div className="filter-group">
                                <label>Search</label>
                                <div className="search-input">
                                    <FiSearch />
                                    <input
                                        type="text"
                                        placeholder="Search vehicles..."
                                        value={filters.search}
                                        onChange={(e) => handleFilterChange('search', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="filter-group">
                                <label>Category</label>
                                <select
                                    value={filters.category}
                                    onChange={(e) => handleFilterChange('category', e.target.value)}
                                >
                                    <option value="">All Categories</option>
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="filter-group">
                                <label>Fuel Type</label>
                                <select
                                    value={filters.fuelType}
                                    onChange={(e) => handleFilterChange('fuelType', e.target.value)}
                                >
                                    <option value="">All Fuel Types</option>
                                    {fuelTypes.map(fuel => (
                                        <option key={fuel} value={fuel}>{fuel}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="filter-group">
                                <label>Transmission</label>
                                <select
                                    value={filters.transmission}
                                    onChange={(e) => handleFilterChange('transmission', e.target.value)}
                                >
                                    <option value="">All</option>
                                    {transmissions.map(trans => (
                                        <option key={trans} value={trans}>{trans}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="filter-group">
                                <label>Min Price ($)</label>
                                <input
                                    type="number"
                                    placeholder="Min"
                                    value={filters.minPrice}
                                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                                />
                            </div>

                            <div className="filter-group">
                                <label>Max Price ($)</label>
                                <input
                                    type="number"
                                    placeholder="Max"
                                    value={filters.maxPrice}
                                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="filters-actions">
                            <Button variant="ghost" onClick={clearFilters}>Clear All</Button>
                            <Button onClick={applyFilters}>Apply Filters</Button>
                        </div>
                    </div>
                )}

                {/* Vehicles Grid */}
                {loading ? (
                    <div className={`vehicles-grid ${viewMode}`}>
                        {[...Array(6)].map((_, i) => <CardSkeleton key={i} />)}
                    </div>
                ) : vehicles.length === 0 ? (
                    <div className="no-results">
                        <span className="no-results-icon">🚗</span>
                        <h3>No vehicles found</h3>
                        <p>Try adjusting your filters or search terms</p>
                        <Button onClick={clearFilters}>Clear Filters</Button>
                    </div>
                ) : (
                    <div className={`vehicles-grid ${viewMode}`}>
                        {vehicles.map((vehicle) => (
                            <Link to={`/vehicles/${vehicle._id}`} key={vehicle._id}>
                                <Card className="vehicle-card" padding="none">
                                    <div className="vehicle-image">
                                        {vehicle.images?.[0] ? (
                                            <img src={vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} />
                                        ) : (
                                            <div className="vehicle-placeholder">
                                                <span>{getVehicleEmoji(vehicle.category)}</span>
                                            </div>
                                        )}
                                        <div className="vehicle-badges">
                                            {getStatusBadge(vehicle.status)}
                                            <Badge variant="primary">{vehicle.category}</Badge>
                                        </div>
                                    </div>

                                    <div className="vehicle-info">
                                        <h3>{vehicle.year} {vehicle.make} {vehicle.model}</h3>
                                        <div className="vehicle-specs">
                                            <span>⛽ {vehicle.fuelType}</span>
                                            <span>⚙️ {vehicle.transmission}</span>
                                            <span>👥 {vehicle.seats} seats</span>
                                        </div>
                                        <div className="vehicle-footer">
                                            <div className="vehicle-price">
                                                <span className="price">${vehicle.pricePerDay}</span>
                                                <span className="per-day">/ day</span>
                                            </div>
                                            <Button size="sm" disabled={vehicle.status !== 'available'}>
                                                {vehicle.status === 'available' ? 'Book Now' : 'Unavailable'}
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Vehicles;
