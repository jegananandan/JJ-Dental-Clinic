const mongoose = require('mongoose');
const { getMockModel } = require('./dbMock');
const db = require('../config/db');

const contentSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true }
}, { timestamps: true });

const getMongooseModel = () => {
  return mongoose.models.Content || mongoose.model('Content', contentSchema);
};

const getModel = () => {
  if (db.isConnected()) {
    return getMongooseModel();
  } else {
    return getMockModel('Content');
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
