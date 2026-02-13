import express from "express";
import cors from "cors";
import authRoute from "./routes/auth.js";
import translateRoute from "./routes/translate.js";
import commonPhraseRoute from "./routes/common-phrases.js";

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
app.use("/translate", translateRoute);
app.use("/common-phrases", commonPhraseRoute);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ 
    response: "API is healthy", 
  });
});
