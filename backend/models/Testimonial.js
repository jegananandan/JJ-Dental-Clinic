const mongoose = require('mongoose');
const { getMockModel } = require('./dbMock');
const db = require('../config/db');

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  treatment: { type: String, default: '' },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' }
}, { timestamps: true });

const getMongooseModel = () => {
  return mongoose.models.Testimonial || mongoose.model('Testimonial', testimonialSchema);
};

const getModel = () => {
  if (db.isConnected()) {
    return getMongooseModel();
  } else {
    return getMockModel('Testimonial');
  }
};

module.exports = new Proxy({}, {
  get: (target, prop) => {
    const activeModel = getModel();
    const value = activeModel[prop];
    if (typeof value === 'function') {
      return value.bind(activeModel);
    }
    return value;
  }
});
