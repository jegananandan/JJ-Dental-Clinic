const express = require('express');
const router = express.Router();
const {
  createInquiry,
  getInquiries,
  toggleInquiryRead,
  deleteInquiry,
} = require('../controllers/inquiryController');
const { protect } = require('../middleware/auth');

router.post('/', createInquiry);
router.get('/', protect, getInquiries);
router.put('/:id', protect, toggleInquiryRead);
router.delete('/:id', protect, deleteInquiry);

module.exports = router;
