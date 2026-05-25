const Appointment = require('../models/Appointment');
const emailService = require('../services/emailService');

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Public
const createAppointment = async (req, res) => {
  const { name, phone, email, date, time, treatment, notes } = req.body;

  if (!name || !phone || !email || !date || !time || !treatment) {
    return res.status(400).json({ message: 'Please provide all required fields' });
  }

  try {
    const appointment = await Appointment.create({
      name,
      phone,
      email,
      date,
      time,
      treatment,
      notes: notes || '',
      status: 'Pending',
    });

    // Send emails in background (failure shouldn't crash request)
    emailService.sendAppointmentConfirmation(appointment).catch(err => 
      console.error('Failed to send confirmation email:', err)
    );
    emailService.sendAdminNotification(appointment).catch(err => 
      console.error('Failed to send admin notification email:', err)
    );

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully! A confirmation email has been sent.',
      data: appointment,
    });
  } catch (error) {
    console.error('Create Appointment Error:', error);
    res.status(500).json({ message: 'Server error booking appointment' });
  }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private (Admin Only)
const getAppointments = async (req, res) => {
  try {
    // Sort by date (descending) or createdAt
    const appointments = await Appointment.find({});
    // Mock db find returns plain array. In MongoDB we can sort, let's sort manually to support both
    const sortedAppointments = appointments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(sortedAppointments);
  } catch (error) {
    console.error('Get Appointments Error:', error);
    res.status(500).json({ message: 'Server error fetching appointments' });
  }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Private (Admin Only)
const updateAppointmentStatus = async (req, res) => {
  const { status, notes } = req.body;
  const { id } = req.params;

  if (!status) {
    return res.status(400).json({ message: 'Please provide status' });
  }

  try {
    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      id,
      { $set: { status, notes: notes !== undefined ? notes : appointment.notes } },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Appointment updated successfully',
      data: updatedAppointment,
    });
  } catch (error) {
    console.error('Update Appointment Error:', error);
    res.status(500).json({ message: 'Server error updating appointment' });
  }
};

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
// @access  Private (Admin Only)
const deleteAppointment = async (req, res) => {
  const { id } = req.params;

  try {
    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    await Appointment.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Appointment deleted successfully',
    });
  } catch (error) {
    console.error('Delete Appointment Error:', error);
    res.status(500).json({ message: 'Server error deleting appointment' });
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  deleteAppointment,
};
