const Inquiry = require('../models/Inquiry');

// @desc    Submit patient inquiry
// @route   POST /api/inquiries
// @access  Public
const createInquiry = async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'Please fill all required fields' });
  }

  try {
    const inquiry = await Inquiry.create({
      name,
      email,
      phone: phone || '',
      subject,
      message,
      isRead: false,
    });

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully! We will get back to you shortly.',
      data: inquiry,
    });
  } catch (error) {
    console.error('Create Inquiry Error:', error);
    res.status(500).json({ message: 'Server error submitting inquiry' });
  }
};

// @desc    Get all inquiries
// @route   GET /api/inquiries
// @access  Private (Admin Only)
const getInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({});
    // Sort descending by date
    const sorted = inquiries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(sorted);
  } catch (error) {
    console.error('Get Inquiries Error:', error);
    res.status(500).json({ message: 'Server error fetching inquiries' });
  }
};

// @desc    Mark inquiry as read/unread
// @route   PUT /api/inquiries/:id
// @access  Private (Admin Only)
const toggleInquiryRead = async (req, res) => {
  const { id } = req.params;
  const { isRead } = req.body;

  if (isRead === undefined) {
    return res.status(400).json({ message: 'Please specify isRead state' });
  }

  try {
    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      return res.status(404).json({ message: 'Inquiry not found' });
    }

    const updated = await Inquiry.findByIdAndUpdate(
      id,
      { $set: { isRead } },
      { new: true }
    );

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error('Toggle Inquiry Read Error:', error);
    res.status(500).json({ message: 'Server error updating inquiry status' });
  }
};

// @desc    Delete inquiry
// @route   DELETE /api/inquiries/:id
// @access  Private (Admin Only)
const deleteInquiry = async (req, res) => {
  const { id } = req.params;

  try {
    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      return res.status(404).json({ message: 'Inquiry not found' });
    }

    await Inquiry.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Inquiry deleted successfully',
    });
  } catch (error) {
    console.error('Delete Inquiry Error:', error);
    res.status(500).json({ message: 'Server error deleting inquiry' });
  }
};

module.exports = {
  createInquiry,
  getInquiries,
  toggleInquiryRead,
  deleteInquiry,
};
