require("dotenv").config();
const mongoose = require("mongoose");

const app = require("./src/app");

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI) // Connecting to MongoDB
  .then(() => {
    console.log("MongoDB Connected");
    // Start the server after successful MongoDB connection
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1); // Exit the process if connection fails
  });
