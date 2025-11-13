const mongoose = require('mongoose');

const connectDatabase = async () => {
  try {
    await mongoose.connect('mongodb+srv://badal26:badal26@namanstenode.uqxifjn.mongodb.net/namansteDev');
    console.log("✅ Database connected successfully");
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
  }
};

module.exports = connectDatabase;