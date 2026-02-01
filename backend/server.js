import express from "express";
import cors from "cors";
import authRoute from "./routes/auth.js";

const PORT = 3000;

// Initialize server
const app = express();

// Add Access-Control-Allow-Origin headers
app.use(cors())

// Open Port
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });

// Middleware
app.use(express.json());
app.use("/auth", authRoute);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ 
    response: "API is healthy", 
  });
});
