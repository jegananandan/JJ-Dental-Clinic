const mongoose = require('mongoose');

let connected = false;

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.warn('\x1b[33m%s\x1b[0m', 'Warning: MONGODB_URI is not defined in .env. Falling back to local JSON database storage.');
    connected = false;
    return false;
  }

  try {
    // Set a short connection timeout so it doesn't hang the app if Mongo isn't running
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log('\x1b[32m%s\x1b[0m', 'MongoDB Connected successfully.');
    connected = true;
    return true;
  } catch (error) {
    console.warn('\x1b[33m%s\x1b[0m', `Warning: Could not connect to MongoDB: ${error.message}`);
    console.warn('\x1b[33m%s\x1b[0m', 'Falling back to local JSON database storage.');
    connected = false;
    return false;
  }
};

const isConnected = () => connected;

module.exports = { connectDB, isConnected };
