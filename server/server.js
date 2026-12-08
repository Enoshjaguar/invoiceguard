
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();
const invoiceRoutes = require("./routes/invoice.routes");
const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());
app.use("/api/invoices", invoiceRoutes);
// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "InvoiceGuard API is running",
    timestamp: new Date().toISOString()
  });
});

// Start server
const PORT = process.env.PORT || 5000;
const startServer=async()=>{
    await connectDB()
    app.listen(PORT, () => {
  console.log(`InvoiceGuard API running on port ${PORT}`);
});
}
startServer()