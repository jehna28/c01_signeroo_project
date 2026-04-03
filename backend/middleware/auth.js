import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ error: "Authorization header missing" });
    }

    // Expected: Bearer <token>
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "Invalid token format" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    // decoded = { id, username, iat, exp }
    req.user = decoded;

    next();
  } catch (err) {
    console.error("Authentication failed:", err);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

export default authMiddleware;
