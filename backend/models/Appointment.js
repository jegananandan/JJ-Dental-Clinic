const mongoose = require('mongoose');
const { getMockModel } = require('./dbMock');
const db = require('../config/db');

const appointmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  treatment: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'], default: 'Pending' },
  notes: { type: String, default: '' }
}, { timestamps: true });

const getMongooseModel = () => {
  return mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
};

const getModel = () => {
  if (db.isConnected()) {
    return getMongooseModel();
  } else {
    return getMockModel('Appointment');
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
