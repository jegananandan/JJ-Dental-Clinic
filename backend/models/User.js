const mongoose = require('mongoose');
const { getMockModel } = require('./dbMock');
const db = require('../config/db');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' }
}, { timestamps: true });

// We must check if the model is already compiled to prevent Errors in Mongoose
const getMongooseModel = () => {
  return mongoose.models.User || mongoose.model('User', userSchema);
};

const getModel = () => {
  if (db.isConnected()) {
    return getMongooseModel();
  } else {
    return getMockModel('User');
  }
};

// Proxy to dynamically resolve the active db model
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
