const Testimonial = require('../models/Testimonial');

// @desc    Submit a patient testimonial
// @route   POST /api/testimonials
// @access  Public
const createTestimonial = async (req, res) => {
  const { name, rating, comment, treatment } = req.body;

  if (!name || !rating || !comment) {
    return res.status(400).json({ message: 'Please provide name, rating and comment' });
  }

  try {
    const testimonial = await Testimonial.create({
      name,
      rating: Number(rating),
      comment,
      treatment: treatment || '',
      status: 'Approved', // Approved by default for instant local display
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for your feedback! It will be displayed once approved by our team.',
      data: testimonial,
    });
  } catch (error) {
    console.error('Create Testimonial Error:', error);
    res.status(500).json({ message: 'Server error submitting feedback' });
  }
};

// @desc    Get approved testimonials for public display
// @route   GET /api/testimonials/active
// @access  Public
const getActiveTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ status: 'Approved' });
    res.json(testimonials);
  } catch (error) {
    console.error('Get Active Testimonials Error:', error);
    res.status(500).json({ message: 'Server error fetching testimonials' });
  }
};

// @desc    Get all testimonials for management
// @route   GET /api/testimonials
// @access  Private (Admin Only)
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({});
    // Sort descending by date
    const sorted = testimonials.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(sorted);
  } catch (error) {
    console.error('Get Testimonials Error:', error);
    res.status(500).json({ message: 'Server error fetching testimonials' });
  }
};

// @desc    Approve/Reject testimonial status
// @route   PUT /api/testimonials/:id
// @access  Private (Admin Only)
const updateTestimonialStatus = async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  if (!status || !['Pending', 'Approved', 'Rejected'].includes(status)) {
    return res.status(400).json({ message: 'Please provide valid status: Pending, Approved, Rejected' });
  }

  try {
    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }

    const updated = await Testimonial.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );

    res.json({
      success: true,
      message: `Testimonial status updated to ${status}`,
      data: updated,
    });
  } catch (error) {
    console.error('Update Testimonial Error:', error);
    res.status(500).json({ message: 'Server error updating testimonial' });
  }
};

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
// @access  Private (Admin Only)
const deleteTestimonial = async (req, res) => {
  const { id } = req.params;

  try {
    const testimonial = await Testimonial.findById(id);

    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }

    await Testimonial.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Testimonial deleted successfully',
    });
  } catch (error) {
    console.error('Delete Testimonial Error:', error);
    res.status(500).json({ message: 'Server error deleting testimonial' });
  }
};

module.exports = {
  createTestimonial,
  getActiveTestimonials,
  getTestimonials,
  updateTestimonialStatus,
  deleteTestimonial,
};
