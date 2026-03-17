import { useState } from 'react';
import { toast } from 'react-toastify';
import { FiSave, FiMail, FiBell, FiDollarSign, FiShield } from 'react-icons/fi';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import './Admin.css';

const Settings = () => {
    const [loading, setLoading] = useState(false);
    const [settings, setSettings] = useState({
        // Company Settings
        companyName: 'AutoFleet Pro',
        companyEmail: 'contact@autofleetpro.com',
        companyPhone: '+1 (555) 123-4567',
        companyAddress: '123 Fleet Street, Los Angeles, CA 90001',

        // Booking Settings
        minBookingDays: 1,
        maxBookingDays: 30,
        advanceBookingDays: 90,
        cancellationHours: 24,

        // Pricing Settings
        taxRate: 10,
        depositPercentage: 20,
        lateFeePerHour: 25,

        // Notification Settings
        emailNotifications: true,
        smsNotifications: false,
        bookingConfirmation: true,
        paymentReceipt: true,
        reminderBeforePickup: true,
    });

    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = async () => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success('Settings saved successfully!');
        setLoading(false);
    };

    return (
        <div className="admin-settings">
            <div className="admin-page-header">
                <h1>Settings</h1>
                <Button icon={<FiSave />} onClick={handleSave} loading={loading}>Save Changes</Button>
            </div>

            <div className="settings-grid">
                {/* Company Settings */}
                <Card className="settings-card" padding="lg">
                    <div className="settings-card-header">
                        <FiShield />
                        <h3>Company Information</h3>
                    </div>
                    <div className="settings-form">
                        <Input label="Company Name" value={settings.companyName} onChange={(e) => handleChange('companyName', e.target.value)} />
                        <Input label="Email" type="email" value={settings.companyEmail} onChange={(e) => handleChange('companyEmail', e.target.value)} />
                        <Input label="Phone" value={settings.companyPhone} onChange={(e) => handleChange('companyPhone', e.target.value)} />
                        <Input label="Address" value={settings.companyAddress} onChange={(e) => handleChange('companyAddress', e.target.value)} />
                    </div>
                </Card>

                {/* Booking Settings */}
                <Card className="settings-card" padding="lg">
                    <div className="settings-card-header">
                        <FiMail />
                        <h3>Booking Rules</h3>
                    </div>
                    <div className="settings-form">
                        <div className="form-grid">
                            <Input label="Min Booking Days" type="number" value={settings.minBookingDays} onChange={(e) => handleChange('minBookingDays', e.target.value)} />
                            <Input label="Max Booking Days" type="number" value={settings.maxBookingDays} onChange={(e) => handleChange('maxBookingDays', e.target.value)} />
                        </div>
                        <div className="form-grid">
                            <Input label="Advance Booking (days)" type="number" value={settings.advanceBookingDays} onChange={(e) => handleChange('advanceBookingDays', e.target.value)} />
                            <Input label="Free Cancellation (hours)" type="number" value={settings.cancellationHours} onChange={(e) => handleChange('cancellationHours', e.target.value)} />
                        </div>
                    </div>
                </Card>

                {/* Pricing Settings */}
                <Card className="settings-card" padding="lg">
                    <div className="settings-card-header">
                        <FiDollarSign />
                        <h3>Pricing</h3>
                    </div>
                    <div className="settings-form">
                        <div className="form-grid">
                            <Input label="Tax Rate (%)" type="number" value={settings.taxRate} onChange={(e) => handleChange('taxRate', e.target.value)} />
                            <Input label="Deposit (%)" type="number" value={settings.depositPercentage} onChange={(e) => handleChange('depositPercentage', e.target.value)} />
                        </div>
                        <Input label="Late Fee (per hour)" type="number" value={settings.lateFeePerHour} onChange={(e) => handleChange('lateFeePerHour', e.target.value)} />
                    </div>
                </Card>

                {/* Notification Settings */}
                <Card className="settings-card" padding="lg">
                    <div className="settings-card-header">
                        <FiBell />
                        <h3>Notifications</h3>
                    </div>
                    <div className="settings-form">
                        <div className="toggle-group">
                            <label className="toggle-item">
                                <input type="checkbox" checked={settings.emailNotifications} onChange={(e) => handleChange('emailNotifications', e.target.checked)} />
                                <span>Email Notifications</span>
                            </label>
                            <label className="toggle-item">
                                <input type="checkbox" checked={settings.smsNotifications} onChange={(e) => handleChange('smsNotifications', e.target.checked)} />
                                <span>SMS Notifications</span>
                            </label>
                            <label className="toggle-item">
                                <input type="checkbox" checked={settings.bookingConfirmation} onChange={(e) => handleChange('bookingConfirmation', e.target.checked)} />
                                <span>Booking Confirmations</span>
                            </label>
                            <label className="toggle-item">
                                <input type="checkbox" checked={settings.paymentReceipt} onChange={(e) => handleChange('paymentReceipt', e.target.checked)} />
                                <span>Payment Receipts</span>
                            </label>
                            <label className="toggle-item">
                                <input type="checkbox" checked={settings.reminderBeforePickup} onChange={(e) => handleChange('reminderBeforePickup', e.target.checked)} />
                                <span>Pickup Reminders</span>
                            </label>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Settings;
