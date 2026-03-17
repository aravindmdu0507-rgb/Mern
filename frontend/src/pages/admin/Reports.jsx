import { useState, useEffect } from 'react';
import { FiDownload, FiCalendar, FiTrendingUp } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Spinner } from '../../components/ui/Loader';
import './Admin.css';

const Reports = () => {
    const [loading, setLoading] = useState(true);
    const [reportData, setReportData] = useState(null);
    const [period, setPeriod] = useState('month');

    useEffect(() => {
        // Simulate loading
        setTimeout(() => {
            setReportData({
                revenue: {
                    total: 45670,
                    thisMonth: 8920,
                    lastMonth: 7850,
                    growth: 13.6,
                },
                bookings: {
                    total: 234,
                    thisMonth: 42,
                    lastMonth: 38,
                    growth: 10.5,
                },
                vehicles: {
                    total: 56,
                    available: 42,
                    utilization: 75,
                },
                topVehicles: [
                    { name: 'BMW X5', bookings: 28, revenue: 4200 },
                    { name: 'Mercedes S-Class', bookings: 22, revenue: 5500 },
                    { name: 'Toyota Camry', bookings: 35, revenue: 2625 },
                    { name: 'Tesla Model 3', bookings: 18, revenue: 2160 },
                ],
                monthlyRevenue: [
                    { month: 'Jan', revenue: 6500 },
                    { month: 'Feb', revenue: 7200 },
                    { month: 'Mar', revenue: 7850 },
                    { month: 'Apr', revenue: 8920 },
                ],
            });
            setLoading(false);
        }, 500);
    }, [period]);

    if (loading) {
        return <div className="loading-container"><Spinner size="lg" /></div>;
    }

    return (
        <div className="admin-reports">
            <div className="admin-page-header">
                <h1>Reports & Analytics</h1>
                <div className="header-actions">
                    <select className="period-select" value={period} onChange={(e) => setPeriod(e.target.value)}>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                        <option value="quarter">This Quarter</option>
                        <option value="year">This Year</option>
                    </select>
                    <Button variant="secondary" icon={<FiDownload />}>Export</Button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="report-summary">
                <Card className="summary-card" padding="lg">
                    <div className="summary-icon revenue"><FiTrendingUp /></div>
                    <div className="summary-content">
                        <span className="summary-label">Total Revenue</span>
                        <span className="summary-value">${reportData.revenue.total.toLocaleString()}</span>
                        <span className="summary-change positive">+{reportData.revenue.growth}% vs last month</span>
                    </div>
                </Card>
                <Card className="summary-card" padding="lg">
                    <div className="summary-icon bookings"><FiCalendar /></div>
                    <div className="summary-content">
                        <span className="summary-label">Total Bookings</span>
                        <span className="summary-value">{reportData.bookings.total}</span>
                        <span className="summary-change positive">+{reportData.bookings.growth}% vs last month</span>
                    </div>
                </Card>
                <Card className="summary-card" padding="lg">
                    <div className="summary-icon utilization">🚗</div>
                    <div className="summary-content">
                        <span className="summary-label">Fleet Utilization</span>
                        <span className="summary-value">{reportData.vehicles.utilization}%</span>
                        <span className="summary-subtext">{reportData.vehicles.available}/{reportData.vehicles.total} available</span>
                    </div>
                </Card>
            </div>

            {/* Charts Row */}
            <div className="charts-row">
                <Card className="chart-card" padding="lg">
                    <h3>Monthly Revenue</h3>
                    <div className="simple-chart">
                        {reportData.monthlyRevenue.map((item, i) => (
                            <div key={i} className="chart-bar-container">
                                <div className="chart-bar" style={{ height: `${(item.revenue / 10000) * 100}%` }}></div>
                                <span className="chart-label">{item.month}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="chart-card" padding="lg">
                    <h3>Top Performing Vehicles</h3>
                    <div className="top-vehicles-list">
                        {reportData.topVehicles.map((vehicle, i) => (
                            <div key={i} className="top-vehicle-item">
                                <span className="rank">{i + 1}</span>
                                <div className="vehicle-info">
                                    <span className="vehicle-name">{vehicle.name}</span>
                                    <span className="vehicle-stats">{vehicle.bookings} bookings</span>
                                </div>
                                <span className="vehicle-revenue">${vehicle.revenue}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Reports;
