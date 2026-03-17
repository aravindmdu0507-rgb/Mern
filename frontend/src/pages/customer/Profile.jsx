import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit2, FiLock } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/authService';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Card from '../../components/ui/Card';
import './Customer.css';

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [changingPassword, setChangingPassword] = useState(false);

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        defaultValues: {
            name: user?.name || '',
            phone: user?.phone || '',
            street: user?.address?.street || '',
            city: user?.address?.city || '',
            state: user?.address?.state || '',
            zipCode: user?.address?.zipCode || '',
        },
    });

    const { register: registerPw, handleSubmit: handlePwSubmit, formState: { errors: pwErrors }, reset: resetPw, watch } = useForm();
    const newPassword = watch('newPassword');

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            const result = await authService.updateProfile({
                name: data.name,
                phone: data.phone,
                address: {
                    street: data.street,
                    city: data.city,
                    state: data.state,
                    zipCode: data.zipCode,
                },
            });
            updateUser(result.user);
            toast.success('Profile updated successfully!');
            setEditing(false);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const onPasswordSubmit = async (data) => {
        setLoading(true);
        try {
            await authService.updateProfile({ password: data.newPassword });
            toast.success('Password changed successfully!');
            setChangingPassword(false);
            resetPw();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to change password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="customer-page">
            <div className="container">
                <div className="page-header">
                    <h1>My <span className="gradient-text">Profile</span></h1>
                    <p>Manage your account information</p>
                </div>

                <div className="profile-layout">
                    {/* Profile Card */}
                    <Card className="profile-card" padding="lg">
                        <div className="profile-header">
                            <div className="profile-avatar">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt={user.name} />
                                ) : (
                                    <span>{user?.name?.charAt(0).toUpperCase()}</span>
                                )}
                            </div>
                            <div className="profile-info">
                                <h2>{user?.name}</h2>
                                <p>{user?.email}</p>
                                <span className="role-badge">{user?.role}</span>
                            </div>
                        </div>

                        {!editing ? (
                            <div className="profile-details">
                                <div className="detail-item">
                                    <FiUser />
                                    <div>
                                        <span className="label">Full Name</span>
                                        <span className="value">{user?.name}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <FiMail />
                                    <div>
                                        <span className="label">Email</span>
                                        <span className="value">{user?.email}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <FiPhone />
                                    <div>
                                        <span className="label">Phone</span>
                                        <span className="value">{user?.phone || 'Not provided'}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <FiMapPin />
                                    <div>
                                        <span className="label">Address</span>
                                        <span className="value">
                                            {user?.address?.street
                                                ? `${user.address.street}, ${user.address.city}, ${user.address.state} ${user.address.zipCode}`
                                                : 'Not provided'}
                                        </span>
                                    </div>
                                </div>

                                <div className="profile-actions">
                                    <Button icon={<FiEdit2 />} onClick={() => setEditing(true)}>
                                        Edit Profile
                                    </Button>
                                    <Button variant="secondary" icon={<FiLock />} onClick={() => setChangingPassword(true)}>
                                        Change Password
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <form className="profile-form" onSubmit={handleSubmit(onSubmit)}>
                                <Input
                                    label="Full Name"
                                    error={errors.name?.message}
                                    {...register('name', { required: 'Name is required' })}
                                />
                                <Input
                                    label="Phone Number"
                                    error={errors.phone?.message}
                                    {...register('phone')}
                                />
                                <Input
                                    label="Street Address"
                                    {...register('street')}
                                />
                                <div className="form-row">
                                    <Input label="City" {...register('city')} />
                                    <Input label="State" {...register('state')} />
                                </div>
                                <Input label="ZIP Code" {...register('zipCode')} />

                                <div className="form-actions">
                                    <Button variant="secondary" type="button" onClick={() => { setEditing(false); reset(); }}>
                                        Cancel
                                    </Button>
                                    <Button type="submit" loading={loading}>
                                        Save Changes
                                    </Button>
                                </div>
                            </form>
                        )}
                    </Card>

                    {/* Password Change Modal-like section */}
                    {changingPassword && (
                        <Card className="password-card" padding="lg">
                            <h3>Change Password</h3>
                            <form onSubmit={handlePwSubmit(onPasswordSubmit)}>
                                <Input
                                    label="New Password"
                                    type="password"
                                    error={pwErrors.newPassword?.message}
                                    {...registerPw('newPassword', {
                                        required: 'Password is required',
                                        minLength: { value: 6, message: 'Minimum 6 characters' },
                                    })}
                                />
                                <Input
                                    label="Confirm Password"
                                    type="password"
                                    error={pwErrors.confirmPassword?.message}
                                    {...registerPw('confirmPassword', {
                                        required: 'Please confirm password',
                                        validate: (val) => val === newPassword || 'Passwords do not match',
                                    })}
                                />
                                <div className="form-actions">
                                    <Button variant="secondary" type="button" onClick={() => { setChangingPassword(false); resetPw(); }}>
                                        Cancel
                                    </Button>
                                    <Button type="submit" loading={loading}>
                                        Update Password
                                    </Button>
                                </div>
                            </form>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
