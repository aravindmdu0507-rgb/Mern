import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { FiMail, FiArrowLeft, FiCheck } from 'react-icons/fi';
import authService from '../../services/authService';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import './Auth.css';

const ForgotPassword = () => {
    const [loading, setLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        setLoading(true);
        try {
            await authService.forgotPassword(data.email);
            setEmailSent(true);
            toast.success('Password reset email sent!');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to send reset email');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card glass-card">
                    {emailSent ? (
                        <div className="email-sent">
                            <div className="success-icon">
                                <FiCheck />
                            </div>
                            <h2>Check Your Email</h2>
                            <p>
                                We've sent a password reset link to your email address.
                                Please check your inbox and follow the instructions.
                            </p>
                            <Link to="/login" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                                Back to Login
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="auth-header">
                                <h1>Forgot Password?</h1>
                                <p>Enter your email to reset your password</p>
                            </div>

                            <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                                <Input
                                    label="Email Address"
                                    type="email"
                                    placeholder="Enter your email"
                                    icon={<FiMail />}
                                    error={errors.email?.message}
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: 'Invalid email address',
                                        },
                                    })}
                                />

                                <Button type="submit" fullWidth loading={loading}>
                                    Send Reset Link
                                </Button>
                            </form>

                            <div className="auth-footer">
                                <Link to="/login" className="back-link">
                                    <FiArrowLeft /> Back to Login
                                </Link>
                            </div>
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

export default ForgotPassword;
