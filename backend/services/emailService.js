const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const LOGS_DIR = path.join(__dirname, '../logs');

// Ensure logs directory exists
if (!fs.existsSync(LOGS_DIR)) {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
}

const logEmail = (to, subject, html) => {
  const logPath = path.join(LOGS_DIR, 'sent_emails.txt');
  const logMessage = `
========================================
[EMAIL LOG] - ${new Date().toISOString()}
TO: ${to}
SUBJECT: ${subject}
BODY:
${html.replace(/<[^>]*>/g, '')} // Strip HTML for console readability
========================================
`;
  console.log(logMessage);
  fs.appendFileSync(logPath, logMessage, 'utf8');
};

const sendEmail = async (to, subject, html) => {
  // Check if SMTP configuration is default or not set
  const isDummyHost = process.env.EMAIL_HOST === 'smtp.mailtrap.io' && process.env.EMAIL_USER === 'your_smtp_user';
  
  if (isDummyHost || !process.env.EMAIL_HOST || !process.env.EMAIL_USER) {
    logEmail(to, subject, html);
    return { success: true, mocked: true };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: parseInt(process.env.EMAIL_PORT || '587') === 465,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"${process.env.EMAIL_FROM_NAME || 'JJ Dental Clinic'}" <${process.env.EMAIL_FROM || 'notifications@jjdental.com'}>`,
      to,
      subject,
      html,
    });

    console.log(`Email sent: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email via Nodemailer:', error);
    // Fall back to logging so the main application action doesn't fail
    logEmail(to, subject, html);
    return { success: false, error: error.message, mocked: true };
  }
};

const sendAppointmentConfirmation = async (appointment) => {
  const subject = `Appointment Booking Confirmation - JJ Dental Clinic`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0f2fe; border-radius: 8px; background-color: #fcfcfc;">
      <h2 style="color: #0d9488; border-bottom: 2px solid #e0f2fe; padding-bottom: 10px;">Appointment Confirmed!</h2>
      <p>Dear <strong>${appointment.name}</strong>,</p>
      <p>Thank you for choosing JJ Dental Clinic. Your appointment has been booked. Below are the details:</p>
      
      <div style="background-color: #e0f2fe; padding: 15px; border-radius: 6px; margin: 20px 0;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 5px 0; color: #0369a1; font-weight: bold;">Treatment:</td>
            <td style="padding: 5px 0;">${appointment.treatment}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; color: #0369a1; font-weight: bold;">Date:</td>
            <td style="padding: 5px 0;">${appointment.date}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; color: #0369a1; font-weight: bold;">Time:</td>
            <td style="padding: 5px 0;">${appointment.time}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; color: #0369a1; font-weight: bold;">Clinic Phone:</td>
            <td style="padding: 5px 0;">+91 9751503942</td>
          </tr>
        </table>
      </div>
      
      <p>If you need to reschedule or cancel your appointment, please contact us at least 24 hours in advance at <strong>jjdentalclinc@gmail.com</strong> or call our emergency line.</p>
      
      <div style="margin-top: 30px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 10px; text-align: center;">
        <p>JJ Dental Clinic | Professional Dental Care</p>
        <p>123 Medical Plaza, Suite 400 | +91 9751503942</p>
      </div>
    </div>
  `;

  return sendEmail(appointment.email, subject, html);
};

const sendAdminNotification = async (appointment) => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@jjdental.com';
  const subject = `New Appointment Booked - ${appointment.name}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #cbd5e1; border-radius: 8px;">
      <h2 style="color: #0369a1; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">New Appointment Request</h2>
      <p>A new appointment has been scheduled by a patient. Details below:</p>
      
      <div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; margin: 20px 0; border: 1px solid #e2e8f0;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 5px 0; font-weight: bold; width: 120px;">Patient Name:</td>
            <td style="padding: 5px 0;">${appointment.name}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; font-weight: bold;">Phone:</td>
            <td style="padding: 5px 0;">${appointment.phone}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; font-weight: bold;">Email:</td>
            <td style="padding: 5px 0;">${appointment.email}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; font-weight: bold;">Treatment:</td>
            <td style="padding: 5px 0;">${appointment.treatment}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; font-weight: bold;">Date:</td>
            <td style="padding: 5px 0;">${appointment.date}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; font-weight: bold;">Time:</td>
            <td style="padding: 5px 0;">${appointment.time}</td>
          </tr>
          <tr>
            <td style="padding: 5px 0; font-weight: bold;">Notes:</td>
            <td style="padding: 5px 0;">${appointment.notes || 'None'}</td>
          </tr>
        </table>
      </div>
      
      <p>Please log in to the admin dashboard to confirm or manage this appointment.</p>
    </div>
  `;

  return sendEmail(adminEmail, subject, html);
};

module.exports = {
  sendAppointmentConfirmation,
  sendAdminNotification,
};
