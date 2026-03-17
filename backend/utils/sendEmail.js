import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
    // Create transporter
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    // Email options
    const mailOptions = {
        from: `AutoFleet Pro <${process.env.EMAIL_USER}>`,
        to: options.email,
        subject: options.subject,
        html: options.html,
    };

    // Send email
    try {
        await transporter.sendMail(mailOptions);
        console.log(`✅ Email sent to ${options.email}`);
        return true;
    } catch (error) {
        console.error(`❌ Email error: ${error.message}`);
        // In development, don't throw error for email failures
        if (process.env.NODE_ENV === 'development') {
            console.log('📧 Email would have been sent in production');
            return true;
        }
        throw new Error('Email could not be sent');
    }
};

// Email templates
export const sendWelcomeEmail = async (user) => {
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0;">🚗 AutoFleet Pro</h1>
      </div>
      <div style="padding: 30px; background: #f8fafc;">
        <h2 style="color: #1e293b;">Welcome aboard, ${user.name}!</h2>
        <p style="color: #475569; line-height: 1.6;">
          Thank you for joining AutoFleet Pro. We're excited to have you as part of our community.
        </p>
        <p style="color: #475569; line-height: 1.6;">
          With your account, you can:
        </p>
        <ul style="color: #475569; line-height: 1.8;">
          <li>Browse and rent premium vehicles</li>
          <li>Book service appointments</li>
          <li>Track your rental history</li>
          <li>Manage your profile</li>
        </ul>
        <a href="${process.env.FRONTEND_URL}/dashboard" 
           style="display: inline-block; background: #F59E0B; color: white; padding: 12px 30px; 
                  text-decoration: none; border-radius: 6px; margin-top: 20px;">
          Go to Dashboard
        </a>
      </div>
      <div style="padding: 20px; text-align: center; color: #94a3b8; font-size: 12px;">
        <p>© 2024 AutoFleet Pro. All rights reserved.</p>
      </div>
    </div>
  `;

    await sendEmail({
        email: user.email,
        subject: 'Welcome to AutoFleet Pro! 🚗',
        html,
    });
};

export const sendPasswordResetEmail = async (user, resetUrl) => {
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0;">🚗 AutoFleet Pro</h1>
      </div>
      <div style="padding: 30px; background: #f8fafc;">
        <h2 style="color: #1e293b;">Password Reset Request</h2>
        <p style="color: #475569; line-height: 1.6;">
          Hi ${user.name},
        </p>
        <p style="color: #475569; line-height: 1.6;">
          We received a request to reset your password. Click the button below to set a new password:
        </p>
        <a href="${resetUrl}" 
           style="display: inline-block; background: #EF4444; color: white; padding: 12px 30px; 
                  text-decoration: none; border-radius: 6px; margin: 20px 0;">
          Reset Password
        </a>
        <p style="color: #94a3b8; font-size: 14px;">
          This link will expire in 10 minutes. If you didn't request this, please ignore this email.
        </p>
      </div>
      <div style="padding: 20px; text-align: center; color: #94a3b8; font-size: 12px;">
        <p>© 2024 AutoFleet Pro. All rights reserved.</p>
      </div>
    </div>
  `;

    await sendEmail({
        email: user.email,
        subject: 'Password Reset - AutoFleet Pro',
        html,
    });
};

export const sendBookingConfirmationEmail = async (user, booking, vehicle) => {
    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0;">🚗 AutoFleet Pro</h1>
      </div>
      <div style="padding: 30px; background: #f8fafc;">
        <h2 style="color: #10B981;">✅ Booking Confirmed!</h2>
        <p style="color: #475569;">Hi ${user.name}, your booking has been confirmed.</p>
        
        <div style="background: white; border-radius: 8px; padding: 20px; margin: 20px 0; border: 1px solid #e2e8f0;">
          <h3 style="color: #1e293b; margin-top: 0;">Booking Details</h3>
          <table style="width: 100%; color: #475569;">
            <tr><td style="padding: 8px 0;"><strong>Booking #:</strong></td><td>${booking.bookingNumber}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>Vehicle:</strong></td><td>${vehicle.year} ${vehicle.make} ${vehicle.model}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>Pickup:</strong></td><td>${new Date(booking.pickupDate).toLocaleDateString()}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>Drop-off:</strong></td><td>${new Date(booking.dropoffDate).toLocaleDateString()}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>Location:</strong></td><td>${booking.pickupLocation}</td></tr>
            <tr><td style="padding: 8px 0;"><strong>Total:</strong></td><td style="color: #10B981; font-weight: bold;">$${booking.totalAmount}</td></tr>
          </table>
        </div>
        
        <a href="${process.env.FRONTEND_URL}/bookings/${booking._id}" 
           style="display: inline-block; background: #F59E0B; color: white; padding: 12px 30px; 
                  text-decoration: none; border-radius: 6px;">
          View Booking
        </a>
      </div>
      <div style="padding: 20px; text-align: center; color: #94a3b8; font-size: 12px;">
        <p>© 2024 AutoFleet Pro. All rights reserved.</p>
      </div>
    </div>
  `;

    await sendEmail({
        email: user.email,
        subject: `Booking Confirmed - ${booking.bookingNumber}`,
        html,
    });
};

export default sendEmail;
