require("dotenv").config();
const app = require("./app");
const serverApp = app && app.default ? app.default : app;
const { connectDB } = require("./config/database");

const PORT = process.env.PORT || 7777;

const startServer = async () => {
  try {
    await connectDB();
    serverApp.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
