const express = require('express');
const router = express.Router();
const {
  createTestimonial,
  getActiveTestimonials,
  getTestimonials,
  updateTestimonialStatus,
  deleteTestimonial,
} = require('../controllers/testimonialController');
const { protect } = require('../middleware/auth');

router.post('/', createTestimonial);
router.get('/active', getActiveTestimonials);
router.get('/', protect, getTestimonials);
router.put('/:id', protect, updateTestimonialStatus);
router.delete('/:id', protect, deleteTestimonial);

module.exports = router;
