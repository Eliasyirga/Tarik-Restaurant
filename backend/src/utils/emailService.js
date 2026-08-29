const nodemailer = require('nodemailer');
const config = require('../config/env');
const logger = require('./logger');

/**
 * Pluggable Email Service using Nodemailer.
 * In development with no SMTP config, emails are logged to console instead of sent.
 * Configure EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS in .env for real sending.
 */
class EmailService {
  constructor() {
    if (config.email && config.email.host) {
      this.transporter = nodemailer.createTransport({
        host: config.email.host,
        port: config.email.port || 587,
        secure: config.email.secure || false,
        auth: {
          user: config.email.user,
          pass: config.email.pass,
        },
      });
    } else {
      // Development fallback: log emails instead of sending
      this.transporter = null;
    }
  }

  /**
   * Send an email.
   * @param {object} options - { to, subject, html, text }
   */
  async send({ to, subject, html, text }) {
    if (!this.transporter) {
      logger.info(`[EmailService - DEV MODE] To: ${to} | Subject: ${subject}`);
      logger.info(`[EmailService - DEV MODE] Body: ${text || html}`);
      return;
    }

    try {
      const info = await this.transporter.sendMail({
        from: config.email.from || '"Restaurant Platform" <no-reply@restaurant.com>',
        to,
        subject,
        html,
        text,
      });
      logger.info(`Email sent: ${info.messageId}`);
    } catch (error) {
      logger.error('Email send failed:', error);
      throw error;
    }
  }

  /**
   * Send a password reset email with reset link.
   * @param {string} email - Recipient email
   * @param {string} resetToken - Plaintext reset token (hashed version stored in DB)
   */
  async sendPasswordReset(email, resetToken) {
    const resetUrl = `${config.clientUrl}/reset-password/${resetToken}`;
    await this.send({
      to: email,
      subject: 'Password Reset Request',
      html: `
        <h2>Password Reset</h2>
        <p>You requested a password reset. Click the link below to reset your password.</p>
        <p>This link expires in <strong>1 hour</strong>.</p>
        <a href="${resetUrl}" style="display:inline-block;padding:12px 24px;background:#E53E3E;color:white;text-decoration:none;border-radius:6px;">Reset Password</a>
        <p>If you did not request this, please ignore this email.</p>
      `,
      text: `Reset your password: ${resetUrl}`,
    });
  }

  /**
   * Send reservation confirmation email.
   * @param {string} email - Recipient email
   * @param {object} reservation - Reservation details
   */
  async sendReservationConfirmation(email, reservation) {
    await this.send({
      to: email,
      subject: `Reservation Confirmed — #${reservation.reservationNumber}`,
      html: `
        <h2>Reservation Confirmed</h2>
        <p>Dear ${reservation.customerName},</p>
        <p>Your reservation has been <strong>confirmed</strong>.</p>
        <ul>
          <li><strong>Reservation #:</strong> ${reservation.reservationNumber}</li>
          <li><strong>Date:</strong> ${reservation.reservationDate}</li>
          <li><strong>Time:</strong> ${reservation.reservationTime}</li>
          <li><strong>Guests:</strong> ${reservation.guestCount}</li>
        </ul>
        <p>We look forward to seeing you!</p>
      `,
      text: `Reservation #${reservation.reservationNumber} confirmed for ${reservation.reservationDate} at ${reservation.reservationTime}.`,
    });
  }
}

module.exports = new EmailService();
