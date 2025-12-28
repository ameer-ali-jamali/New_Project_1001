const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();
const dotEnv = process.env;

// Import routes
const authRoutes = require("./routes/auth");
const employeeRoutes = require("./routes/employee");
const companyRoutes = require("./routes/company");
const emissionRoutes = require("./routes/emission");
const employeeTransportation = require("./routes/employeeTransportation");
const transportationRoutes = require("./routes/transportation");
const workingHoursRoutes = require("./routes/workingHours");

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/emissions", emissionRoutes);
app.use("/api/employeeTransportations", employeeTransportation);
app.use("/api/transportations", transportationRoutes);
app.use("/api/workinghours", workingHoursRoutes);

mongoose.connection.on("error", (err) => {
  console.error("MongoDB Connection Error:", err);
});

mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
});

mongoose
  .connect(dotEnv.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Database connected");
    // Start the server only after successful connection
    app.listen(dotEnv.PORT || 5000, () => {
      console.log(`Server is running on port ${dotEnv.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.error("Database connection error:", err);
    process.exit(1); // Exit the process if connection fails
  });
