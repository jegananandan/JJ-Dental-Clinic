const express = require('express');
const router = express.Router();
const { getContent, updateContentByKey } = require('../controllers/contentController');
const { protect } = require('../middleware/auth');

router.get('/', getContent);
router.put('/:key', protect, updateContentByKey);

module.exports = router;
