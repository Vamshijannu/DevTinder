const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI is not configured in environment variables");
    }

    const options = {
      tls: true,
    };

    // Only allow invalid certificates in development
    if (process.env.NODE_ENV !== "production") {
      options.tlsAllowInvalidCertificates = true;
    }

    await mongoose.connect(uri, options);
    console.log("Successfully connected to MongoDB using Mongoose!");
    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

module.exports = { connectDB };
