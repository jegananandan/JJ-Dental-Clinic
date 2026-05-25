const mongoose = require('mongoose');
const { getMockModel } = require('./dbMock');
const db = require('../config/db');

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false }
}, { timestamps: true });

const getMongooseModel = () => {
  return mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
};

const getModel = () => {
  if (db.isConnected()) {
    return getMongooseModel();
  } else {
    return getMockModel('Inquiry');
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
