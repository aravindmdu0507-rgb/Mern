import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { FiLock, FiEye, FiEyeOff, FiCheck } from 'react-icons/fi';
import authService from '../../services/authService';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import './Auth.css';

const ResetPassword = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resetSuccess, setResetSuccess] = useState(false);
    const { token } = useParams();
    const navigate = useNavigate();

    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const password = watch('password');

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            await authService.resetPassword(token, data.password);
            setResetSuccess(true);
            toast.success('Password reset successfully!');
            setTimeout(() => navigate('/login'), 3000);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Reset failed. Token may be expired.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card glass-card">
                    {resetSuccess ? (
                        <div className="email-sent">
                            <div className="success-icon">
                                <FiCheck />
                            </div>
                            <h2>Password Reset!</h2>
                            <p>
                                Your password has been successfully reset.
                                Redirecting you to login...
                            </p>
                            <Link to="/login" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                                Go to Login
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="auth-header">
                                <h1>Reset Password</h1>
                                <p>Enter your new password</p>
                            </div>

                            <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                                <div className="password-field">
                                    <Input
                                        label="New Password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter new password"
                                        icon={<FiLock />}
                                        error={errors.password?.message}
                                        {...register('password', {
                                            required: 'Password is required',
                                            minLength: {
                                                value: 6,
                                                message: 'Password must be at least 6 characters',
                                            },
                                        })}
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <FiEyeOff /> : <FiEye />}
                                    </button>
                                </div>

                                <Input
                                    label="Confirm Password"
                                    type="password"
                                    placeholder="Confirm new password"
                                    icon={<FiLock />}
                                    error={errors.confirmPassword?.message}
                                    {...register('confirmPassword', {
                                        required: 'Please confirm your password',
                                        validate: (value) => value === password || 'Passwords do not match',
                                    })}
                                />

                                <Button type="submit" fullWidth loading={loading}>
                                    Reset Password
                                </Button>
                            </form>
                        </>
                    )}
                </div>

                <div className="auth-decoration">
                    <div className="decoration-circle"></div>
                    <div className="decoration-circle"></div>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
