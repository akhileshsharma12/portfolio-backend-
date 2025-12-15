const express = require("express");
const cors = require("cors");
require("dotenv/config");
const pool = require("./config/db.js");

const contactRoutes = require("./routes/contactRoutes");

const app = express();
pool.connect();

// Middleware
app.use(cors({
    allowedOrigins: process.env.ALLOWED_ORIGINS
}));
app.use(express.json());

// Routes
app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
