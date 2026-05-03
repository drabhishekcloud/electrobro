const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

let dbReady = false;
const MOCK_DB_PATH = path.join(__dirname, '../data/mock_db.json');

// Ensure data directory exists
if (!fs.existsSync(path.dirname(MOCK_DB_PATH))) {
  fs.mkdirSync(path.dirname(MOCK_DB_PATH), { recursive: true });
}

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('mock-endpoint') || process.env.MONGODB_URI.includes('localhost')) {
        throw new Error('Valid MONGODB_URI not provided. Entering Cloud-Persistence Fallback.');
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    dbReady = true;
  } catch (error) {
    console.error(`⚠️ MongoDB Connection Error: ${error.message}`);
    console.warn('🚀 RESILIENCE NODE ACTIVE: Using Local-Persistence Fallback (Session persistence enabled).');
    dbReady = false;
  }
};

const isDbReady = () => dbReady;

module.exports = { connectDB, isDbReady };
