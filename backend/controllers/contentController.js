const Content = require('../models/Content');

// @desc    Get all website copy content key-values
// @route   GET /api/content
// @access  Public
const getContent = async (req, res) => {
  try {
    const contents = await Content.find({});
    // Convert array to a single keyed object for easier frontend consumption
    const contentMap = {};
    contents.forEach(item => {
      contentMap[item.key] = item.value;
    });
    res.json(contentMap);
  } catch (error) {
    console.error('Get Content Error:', error);
    res.status(500).json({ message: 'Server error retrieving website content' });
  }
};

// @desc    Update website copy content by key
// @route   PUT /api/content/:key
// @access  Private (Admin Only)
const updateContentByKey = async (req, res) => {
  const { key } = req.params;
  const { value } = req.body;

  if (value === undefined) {
    return res.status(400).json({ message: 'Please provide content value' });
  }

  try {
    let contentItem = await Content.findOne({ key });

    if (contentItem) {
      // Update existing content
      const updated = await Content.findByIdAndUpdate(
        contentItem._id || contentItem.id,
        { $set: { value } },
        { new: true }
      );
      res.json({
        success: true,
        message: `Content for ${key} updated successfully`,
        data: updated,
      });
    } else {
      // Create new content block if not exist
      const created = await Content.create({
        key,
        value,
      });
      res.status(201).json({
        success: true,
        message: `Content for ${key} created successfully`,
        data: created,
      });
    }
  } catch (error) {
    console.error('Update Content Error:', error);
    res.status(500).json({ message: 'Server error updating content block' });
  }
};

module.exports = {
  getContent,
  updateContentByKey,
};
