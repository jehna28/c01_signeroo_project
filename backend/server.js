import express from "express";
import cors from "cors";
import authRoute from "./routes/auth.js";
import commonPhraseRoute from "./routes/common-phrases.js";
import messagesRoute from "./routes/messages.js";
import translateRoute from "./routes/translate.js";
import profileRoute from "./routes/profile.js";
import savedTranslationRoute from "./routes/saved-translation.js";
import speechRoute from "./routes/speech.js";
import contactRoute from "./routes/contact.js";

const PORT = 3000;
const app = express();

// Configure CORS to accept requests from frontend
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'http://frontend:5173',
    process.env.FRONTEND_URL],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use("/auth", authRoute);
app.use("/common-phrases", commonPhraseRoute);
app.use("/messages", messagesRoute);
app.use("/translate", translateRoute);
app.use("/profile", profileRoute);
app.use("/saved-translation", savedTranslationRoute);
app.use("/speech", speechRoute);
app.use("/contact", contactRoute);

// Health check
app.get("/health", (req, res) => {
  res.json({ response: "API is healthy" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
